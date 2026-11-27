import sys, zipfile, os
apk = sys.argv[1]; dex = sys.argv[2]
data = open(dex, 'rb').read()
zi = zipfile.ZipInfo('classes.dex')
zi.compress_type = zipfile.ZIP_STORED
zi.date_time = (2026, 1, 1, 0, 0, 0)
with zipfile.ZipFile(apk, 'a') as z:
    z.writestr(zi, data)
print('added classes.dex:', len(data), 'bytes ->', apk)
