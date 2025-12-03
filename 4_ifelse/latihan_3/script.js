var noAngkot = 1;
var jmlAngkot = 10;

for(noAngkot; noAngkot <= jmlAngkot; noAngkot++) {
    if(noAngkot < 7 && noAngkot !== 5) {
        console.log('Angkot No. ' + noAngkot + ' beroperasi dengan baik.');

    } else if(noAngkot === 8 || noAngkot === 10 || noAngkot === 5) { // || atau        && dan
        console.log('Angkot No. ' + noAngkot + ' sedang lembor.');

    } else {
        console.log('Angkot No. ' + noAngkot + ' sedang tidak beroperasi dengan baik.');

    }

}