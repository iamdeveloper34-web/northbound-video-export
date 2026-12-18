import json
TT,TM=json.load(open('tm.json'))
fix=[('we are forced to respond to this',5.6),('vladimir putin said that yesterday',12.85),('russia is not going to attack anyone',168.7),('so on the same day no plans',178.5),('so i say again nato',487.66),('and on the seventh of december he ruled',491.55),('if europe really fears',506.0),('but in the weeks before',516.75)]
for ph,t in fix:
  w=ph.split()
  for k in range(len(TT)):
    if TT[k:k+len(w)]==w: TM[k]=t;break
  else: print('NOFIX',ph)
# keep monotonic inside clip windows
json.dump([TT,TM],open('tm.json','w'))
