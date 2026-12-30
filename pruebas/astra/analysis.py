import numpy as np
for n,f in [(69,440),(81,880),(93,1760)]:
 gain=[]
 for cf in [110,18000]:
  y=np.fromfile(f'f{n}-{cf}.raw',dtype='float32')[:96000].astype(float)
  a=np.abs(np.fft.rfft(y*np.hanning(y.size),n=96000*16))
  k=np.argmax(a[f*16-32:f*16+33])+f*16-32
  gain.append(a[k])
 print(n,k/16,20*np.log10(gain[0]/gain[1]))
for v in ['0.6','0.77']:
 x=[li.split() for li in open('resultsA') if li.startswith('preset '+v+' 48000')]
 y=[li.split() for li in open('../sonnet/results') if li.startswith('48000 ')]
 print(v,[round(20*np.log10(float(b[-4])/float(a[5])),2) for a,b in zip(x,y)])
