import numpy as np
def read(n):return np.fromfile(n+'.raw',dtype='float32').reshape(2,-1).astype(float)
print('La',np.argmax(abs(np.fft.rfft(read('la')[0])))*.5)
print('Dream correlation',np.corrcoef(read('ens')))
for n,f in [(69,440),(81,880),(93,1760)]:
 gain=[abs(np.fft.rfft(read('f'+str(n)+str(i))[0]))[f] for i in [0,1]]
 print(f,20*np.log10(gain[1]/gain[0]))
