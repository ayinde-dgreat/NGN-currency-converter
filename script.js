            document.addEventListener('DOMContentLoaded', function () {
                document.querySelector('form').onsubmit = function () {
                    fetch ('https://api.frankfurter.dev/v2/rates?base=ngn&quotes=usd')
                    .then (request => request.json())
                    .then (data => console.log(data))
                }
            });