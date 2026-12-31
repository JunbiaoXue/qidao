import {part,vec} from './lathe.js';
import {lamina,harvest} from './berries.js';
import {insect} from './fly.js';
import {stepper} from './walk.js';

export function orchard(table){
  const base=part(table,-38.872,.424,12.568,-.063,'flybrain');
  const leaf=harvest(base);
  const x=-.181,z=.736,scale=.1677,y=lamina(x,z);
  const perch=part(leaf,x,y,z,0,'perch');
  const mount=part(perch);
  mount.scale.setScalar(scale);
  const floor=(a,b)=>(lamina(x+scale*a,z+scale*b)-y)/scale;
  const fly=insect(mount);
  const legs=stepper(mount,fly,floor);
  const position=(x=0,y=0,z=0)=>perch.localToWorld(vec(x,y,z));
  const eye=()=>fly.pair[1].getWorldPosition(vec());
  const centre=()=>fly.body.getWorldPosition(vec());
  return {base,fly,legs,perch,mount,floor,position,eye,centre,step(t,groom=-1){
    const u=groom<0?(t+13.)%21:groom;
    const {wash,lift}=fly.phase(t,u);
    legs.step(t,u,wash,lift);
    const shade=leaf.userData.perch;
    // In the local frame of this leaf. The three contact points on
    // either side follow the pads as they comb the compound eyes.
    for(let i=0;i<7;i++){
      const a=i===6?fly.body.position:legs.legs[i].d;
      shade[i].copy(a).multiplyScalar(scale).add(perch.position)
    }
  }}
}
