import numpy as np
from scipy.signal.windows import blackmanharris
for n,f in [(69,440),(81,880),(93,1760)]:
 gain=[]
 for cf in [110,18000]:
  y=np.fromfile(f'f{n}-{cf}.raw',dtype='float32')[:96000].astype(float)
  a=np.abs(np.fft.rfft(y*np.hanning(y.size),n=96000*16))
  k=np.argmax(a[f*16-96:f*16+97])+f*16-96
  gain.append(a[k])
 print(n,k/16,20*np.log10(gain[0]/gain[1]))
for file in ['s6900']+[f'{p}{i}{j}' for i in [0,1] for j in [0,1] for p in ['g0','g1','s103','base']]:
 y=np.fromfile(file+'.raw',dtype='float32')[:96000].astype(float)
 f=np.fft.rfftfreq(len(y),1/48000)
 S=abs(np.fft.rfft(y*blackmanharris(len(y))))**2
 k=np.argmax(S)
 x,a,b=np.log(S[k-1:k+2])
 fundamental=f[k]+(f[1]-f[0])*.5*(x-b)/(x+b-2*a)
 if file=='s6900':
  print('A4',fundamental)
  continue
 band=(f>=20)&(f<=20000)
 keep=(abs(f-np.rint(f/fundamental)*fundamental)>25)&band
 print(file,round(fundamental,3),round(10*np.log10(sum(S[keep])/sum(S[band])),2),'largest dBc',round(10*np.log10(S[keep].max()/S[k]),2))
