/*
    PROGRAM PENGELOLAAN PENUMPANG

    Rules :-
    1. jika angkot kosong, penumpang naik duduk di kerusi pertama, penumpang berikutnya duduk di kerusi berikutnya
    2. jika ada kerusi kosong kerana penumpang turun, penumpang yang naik berikutnya duduk di kerusi kosong terlebih dahulu
    3. asumsi kerusi tidak akan penuh dan akan bertambah terus jika ada penumpang naik

*/


// nama array penumpang

var nama_penumpang;
var array_penumpang = [];

function tambahPenumpang(nama_penumpang) {
    // jika angkot kosong, penumpang naik duduk di kerusi pertama, penumpang berikutnya duduk di kerusi berikutnya
    for(var x = 0; x <= 15; x++) {
        if(array_penumpang[0] == undefined && array_penumpang[1] == undefined && array_penumpang[2] == undefined && array_penumpang[3] == undefined && array_penumpang[4] == undefined && array_penumpang[5] == undefined && array_penumpang[6] == undefined && array_penumpang[7] == undefined && array_penumpang[8] == undefined && array_penumpang[9] == undefined && array_penumpang[10] == undefined && array_penumpang[11] == undefined && array_penumpang[12] == undefined && array_penumpang[13] == undefined && array_penumpang[14] == undefined && array_penumpang[15] == undefined) {
            console.log("kerata masih kosong");
            if(array_penumpang[x] != undefined ||  nama_penumpang != undefined) {
                array_penumpang[x] = nama_penumpang;
                console.log("menambah satu penumpang [" + x + '] : ' + array_penumpang.join());
                break;
            } else if(array_penumpang[x] == 0 || nama_penumpang == 0) {
                console.log('tiada penumpang');
                return 0;
            }
            break;

        // mengisi tempat duduk yang kosong
        } else if (array_penumpang[x] != undefined && nama_penumpang != undefined) {

            var y;
            var test = undefined;

            for( y = 0; y < array_penumpang.length; y++) {
                console.log(array_penumpang[y]);
                if(array_penumpang[y] == test) {
                    array_penumpang[y] = nama_penumpang
                    console.log(array_penumpang[y]);
                    return -1;
                }
            }

            array_penumpang.push(nama_penumpang);
            console.log("tidak kosong");
            console.log("penumpang yang ada : " + array_penumpang.join());
            break;

        } else {
            console.log('tiada penumpang yang naik');
            return 0;
        }
    }
}