
        function calcularIMC() {
            // Obtenemos los valores de los inputs
            const peso = parseFloat(document.getElementById('peso').value);
            const alturaCm = parseFloat(document.getElementById('altura').value);
            const contenedor = document.getElementById('resultado-contenedor');
            const valorTexto = document.getElementById('valor-imc');
            const estadoTexto = document.getElementById('estado-imc');

            if (peso > 0 && alturaCm > 0) {
                // El IMC se calcula con altura en metros: peso / (altura * altura)
                const alturaM = alturaCm / 100;
                const imc = (peso / (alturaM * alturaM)).toFixed(1);

                // Mostrar el contenedor de resultados
                contenedor.classList.remove('hidden');
                valorTexto.innerText = `Tu IMC es: ${imc}`;

                // Clasificación y colores con clases de Tailwind
                if (imc < 18.5) {
                    estadoTexto.innerText = "Bajo peso";
                    contenedor.className = "mt-6 p-4 rounded-lg text-center bg-yellow-100 text-yellow-800";
                } else if (imc >= 18.5 && imc <= 24.9) {
                    estadoTexto.innerText = "Peso Normal";
                    contenedor.className = "mt-6 p-4 rounded-lg text-center bg-green-100 text-green-800";
                } else if (imc >= 25 && imc <= 29.9) {
                    estadoTexto.innerText = "Sobrepeso";
                    contenedor.className = "mt-6 p-4 rounded-lg text-center bg-orange-100 text-orange-800";
                } else {
                    estadoTexto.innerText = "Obesidad";
                    contenedor.className = "mt-6 p-4 rounded-lg text-center bg-red-100 text-red-800";
                }
            } else {
                alert("Por favor, ingresa valores válidos.");
            }
        }