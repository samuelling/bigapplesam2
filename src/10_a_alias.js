/* an unusual era borrows the ordinary one it is most like, wherever it has no rules of its own */
for(const k in BASEK){const b=BASEK[k];for(const T of[JOBS,CAUSE,MET,FROM,WHY,KEEPS,HOMEK,SKY,PWED])if(!T[k]&&T[b])T[k]=T[b]}
for(const k in BASEC){const b=BASEC[k];for(const T of[TOPIC,HAZ,SHOPS,ARTS])if(!T[k]&&T[b])T[k]=T[b];for(const s in STW)if(STW[s][k]===undefined&&STW[s][b]!==undefined)STW[s][k]=STW[s][b];if(SRATE[k]===undefined)SRATE[k]=SRATE[b]||0}
/* kinder places have less of some things */
for(const[k,A]of[['g',{theft:.25,killing:.12,informed:.1,evicted:0,owed:.15,impostor:.3,rumor:.8,quarrel:1.2,kind:1.5,art:1.7,obsess:1.9,contest:1.6,wish:1.4}],['h',{theft:.2,killing:.1,informed:0,evicted:0,owed:.2,kind:1.4,art:1.6}],['e',{evicted:.25,killing:.3,informed:.3,owed:.7,contest:1.8,kind:1.4}],['z',{theft:.15,killing:.08,evicted:0,owed:.1,hurt:.2,obsess:2.4,haunted:1.4,pined:1.3}]])for(const s in A)if(STW[s]&&STW[s][k]!==undefined)STW[s][k]*=A[s];
for(const f in BEAT)for(const b of BEAT[f])for(const k in BASEC)if(b.eras.includes(BASEC[k])&&!b.eras.includes(k))b.eras+=k;
