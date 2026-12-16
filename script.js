document.addEventListener('DOMContentLoaded', function () {
    document.querySelector('form').onsubmit = function () {
        let currency = document.querySelector('#currency').value
        fetch (`https://api.frankfurter.dev/v2/rates?base=ngn&quotes=${currency}`)
        .then (request => request.json())
        .then (data => {console.log(data)
            let rate = data[0].rate
            document.querySelector('body').innerHTML = `1 NGN equals ${rate} ${currency.toUpperCase()}`

        });
        return false;
    }
});