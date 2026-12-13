const Crypto = require('crypto');

var salt = {
    'r1d': 'A2E371B0-B34B-48A5-8C40-A7133F3B5D88',
    'others': 'd44fb0960aa0-a5e6-4a30-250f-6d2df50a'
}

function getPasswd(sn) {
    var md5 = Crypto.createHash('md5');
    const hex = md5.update(sn + getSalt(sn)).digest('hex')
    return hex.substring(0, 8);
}

function getSalt(sn) {
    if (sn.includes('/')) {
        return swapSalt(salt['others']);
    } else {
        return salt['r1d'];
    }
}

function swapSalt(s) {
    return s.split('-').reverse().join('-');
}

const SN = process.argv[2]
console.log(`Usage: ${SN} SN` )

const passwd = getPasswd(SN)
console.log('decrypt password:', passwd)
