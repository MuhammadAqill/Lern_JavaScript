var item = prompt('masukkan nama makanan / minuman : \n (cth: nasi, daging, susu, hamburger, softdrink)');

switch(item) {
    case 'nasi':
    case 'daging':
    case 'susu':
        alert('makanan / minuman SIHAT!');
        break;

    case 'humburger':
    case 'softdrink':
        alert('makanan / minuman TIDAK SIHAT!');
        break;
    default:
        alert('anda memasukkan makana / minuman yang salah!');
}