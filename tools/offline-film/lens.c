/*
 * Small offscreen GL film recorder for macOS. Reads only the studio's pipe,
 * with fixed layouts. No window, browser, audio, network or world state.
 * Build and launch from lens.cjs. Requires the Apple command line tools.
 */
#define GL_SILENCE_DEPRECATION
#include <OpenGL/OpenGL.h>
#include <OpenGL/gl3.h>
#include <stdint.h>
#include <stdlib.h>
#include <stdio.h>

static void die(const char *s){
  fprintf(stderr,"offscreen: %s\n",s);
  exit(1);
}
static void *allocn(size_t size){
  if(!size || size>268435456)die("invalid buffer size");
  void *p=malloc(size);
  if(!p)die("out of memory");
  return p;
}
static void readn(void *p,size_t bytes){
  if(fread(p,1,bytes,stdin)!=bytes)die("short read");
}
static int word(int min,int max){
  int32_t n;readn(&n,4);
  if(n<min||n>max)die("out of range");
  return (int)n;
}
static void check(const char *part){
  GLenum e=glGetError();if(!e)return;
  fprintf(stderr,"GL error %d in %s\n",(int)e,part);exit(1);
}
static GLuint compile(GLenum type){
  GLuint id=glCreateShader(type);
  GLint bytes=word(1,1<<20);
  GLchar *code=allocn(bytes);
  readn(code,bytes);
  glShaderSource(id,1,(const GLchar **)&code,&bytes);
  glCompileShader(id);free(code);
  GLint ok;glGetShaderiv(id,GL_COMPILE_STATUS,&ok);
  if(!ok){
    char log[6144]={0};glGetShaderInfoLog(id,sizeof(log)-1,NULL,log);die(log);
  }
  return id;
}
typedef struct {
  GLuint vao,vbo,ebo,program;
  GLint world,eye,params,matrix,pose,swim;
  GLsizei size;
} Shot;

static void prepare(Shot *s){
  GLuint program=s->program=glCreateProgram();
  GLuint vs=compile(GL_VERTEX_SHADER);
  GLuint fs=compile(GL_FRAGMENT_SHADER);
  glAttachShader(program,vs);glAttachShader(program,fs);
  glLinkProgram(program);glDeleteShader(vs);glDeleteShader(fs);
  GLint ok;glGetProgramiv(program,GL_LINK_STATUS,&ok);
  if(!ok){
    char log[6144]={0};glGetProgramInfoLog(program,sizeof(log)-1,NULL,log);die(log);
  }
  s->world=glGetUniformLocation(program,"worldToScreen");
  s->eye=glGetUniformLocation(program,"eyePos");
  s->params=glGetUniformLocation(program,"params");
  s->matrix=glGetUniformLocation(program,"actor");
  s->pose=glGetUniformLocation(program,"pose");
  s->swim=glGetUniformLocation(program,"swim");
  int n=word(3,1<<21),m=word(3,1<<23);
  GLsizeiptr bytes=(GLsizeiptr)n*9*sizeof(float);
  float *buffer=allocn(bytes);readn(buffer,bytes);
  glGenVertexArrays(1,&s->vao);glBindVertexArray(s->vao);
  glGenBuffers(1,&s->vbo);glBindBuffer(GL_ARRAY_BUFFER,s->vbo);
  glBufferData(GL_ARRAY_BUFFER,bytes,buffer,GL_STATIC_DRAW);free(buffer);
  for(int i=0;i<3;i++){
    glEnableVertexAttribArray(i);
    glVertexAttribPointer(i,3,GL_FLOAT,GL_FALSE,9*sizeof(float),(const void*)(uintptr_t)(3*i*sizeof(float)));
  }
  GLuint *indices=allocn(m*sizeof(GLuint));
  readn(indices,m*sizeof(GLuint));
  for(int i=0;i<m;i++)if(indices[i]>=(GLuint)n)die("index overflow");
  glGenBuffers(1,&s->ebo);glBindBuffer(GL_ELEMENT_ARRAY_BUFFER,s->ebo);
  glBufferData(GL_ELEMENT_ARRAY_BUFFER,m*sizeof(GLuint),indices,GL_STATIC_DRAW);
  free(indices);s->size=m;
  check("load");
}
static void release(Shot *s){
  glDeleteProgram(s->program);glDeleteBuffers(1,&s->vbo);
  glDeleteBuffers(1,&s->ebo);glDeleteVertexArrays(1,&s->vao);
}
static GLuint renderBuffer(GLenum attachment,GLenum storage,int width,int height,int count){
  GLuint id;glGenRenderbuffers(1,&id);glBindRenderbuffer(GL_RENDERBUFFER,id);
  if(count>1)glRenderbufferStorageMultisample(GL_RENDERBUFFER,count,storage,width,height);
  else glRenderbufferStorage(GL_RENDERBUFFER,storage,width,height);
  glFramebufferRenderbuffer(GL_FRAMEBUFFER,attachment,GL_RENDERBUFFER,id);
  return id;
}
static void validate(void){
  if(glCheckFramebufferStatus(GL_FRAMEBUFFER)!=GL_FRAMEBUFFER_COMPLETE)die("incomplete frame");
}
int main(void){
  int width=word(32,8192),height=word(18,4320),samples=word(1,8),n=word(1,64);
  CGLPixelFormatAttribute attr[]={kCGLPFAOpenGLProfile,
    (CGLPixelFormatAttribute)kCGLOGLPVersion_3_2_Core,kCGLPFAAccelerated,(CGLPixelFormatAttribute)0};
  CGLPixelFormatObj pix=NULL;
  CGLContextObj ctx=NULL;
  GLint num=0;
  if(CGLChoosePixelFormat(attr,&pix,&num)!=kCGLNoError || !num)die("no CGL device");
  if(CGLCreateContext(pix,NULL,&ctx)!=kCGLNoError)die("context");
  CGLDestroyPixelFormat(pix);
  if(CGLSetCurrentContext(ctx)!=kCGLNoError)die("current context");
  GLint limit=0;glGetIntegerv(GL_MAX_SAMPLES,&limit);if(limit<samples)samples=limit;
  GLuint fbo[2];glGenFramebuffers(2,fbo);
  glBindFramebuffer(GL_FRAMEBUFFER,fbo[0]);
  GLuint color=renderBuffer(GL_COLOR_ATTACHMENT0,GL_RGBA8,width,height,samples);
  GLuint depth=renderBuffer(GL_DEPTH_ATTACHMENT,GL_DEPTH_COMPONENT24,width,height,samples);
  validate();
  glBindFramebuffer(GL_FRAMEBUFFER,fbo[1]);
  GLuint resolved=renderBuffer(GL_COLOR_ATTACHMENT0,GL_RGBA8,width,height,1);
  validate();
  glViewport(0,0,width,height);
  glEnable(GL_MULTISAMPLE);glDepthFunc(GL_LEQUAL);
  glClearColor(.007f,.086f,.145f,1.f);
  Shot shots[64]={0};
  for(int i=0;i<n;i++)prepare(&shots[i]);
  check("init");
  size_t row=width*4;
  unsigned char *out=allocn(row*height);
  for(;;){
    int count=word(0,8192);if(!count)break;
    GLfloat view[24];readn(view,sizeof(view));
    glBindFramebuffer(GL_FRAMEBUFFER,fbo[0]);
    glDepthMask(GL_TRUE);glClear(GL_COLOR_BUFFER_BIT|GL_DEPTH_BUFFER_BIT);
    for(int j=0;j<count;j++){
      Shot *s=&shots[word(0,n-1)];int flags=word(0,15);
      GLfloat obj[24];readn(obj,sizeof(obj));
      glUseProgram(s->program);glBindVertexArray(s->vao);
      glUniformMatrix4fv(s->world,1,GL_FALSE,view);
      glUniform4fv(s->eye,1,view+16);glUniform4fv(s->params,1,view+20);
      glUniformMatrix4fv(s->matrix,1,GL_FALSE,obj);
      glUniform4fv(s->pose,1,obj+16);glUniform4fv(s->swim,1,obj+20);
      if(flags&1)glEnable(GL_DEPTH_TEST);else glDisable(GL_DEPTH_TEST);
      glDepthMask(flags&2?GL_TRUE:GL_FALSE);
      if(flags&4){
        glEnable(GL_BLEND);
        glBlendFuncSeparate(GL_SRC_ALPHA,(flags&8)?GL_ONE:GL_ONE_MINUS_SRC_ALPHA,GL_ONE,GL_ONE_MINUS_SRC_ALPHA);
      }else glDisable(GL_BLEND);
      glDrawElements(GL_TRIANGLES,s->size,GL_UNSIGNED_INT,NULL);
    }
    glBindFramebuffer(GL_READ_FRAMEBUFFER,fbo[0]);glBindFramebuffer(GL_DRAW_FRAMEBUFFER,fbo[1]);
    glBlitFramebuffer(0,0,width,height,0,0,width,height,GL_COLOR_BUFFER_BIT,GL_NEAREST);
    glBindFramebuffer(GL_READ_FRAMEBUFFER,fbo[1]);
    glReadPixels(0,0,width,height,GL_RGBA,GL_UNSIGNED_BYTE,out);
    check("drawing");
    if(fwrite(out,1,row*height,stdout)!=row*height||fflush(stdout))die("broken pipe");
  }
  for(int i=0;i<n;i++)release(&shots[i]);
  free(out);
  glDeleteRenderbuffers(1,&color);glDeleteRenderbuffers(1,&depth);
  glDeleteRenderbuffers(1,&resolved);glDeleteFramebuffers(2,fbo);
  CGLSetCurrentContext(NULL);CGLDestroyContext(ctx);
  return 0;
}
