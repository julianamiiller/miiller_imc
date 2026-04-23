document.addEventListener('DOMContentLoaded', () => {
    const healthForm = document.getElementById('health-form');
    const formSection = document.getElementById('form-section');
    const resultSection = document.getElementById('result-section');
    const btnVoltar = document.getElementById('btn-voltar');

    const resNome = document.getElementById('res-nome');
    const resImc = document.getElementById('res-imc');
    const resClassificacao = document.getElementById('res-classificacao');
    const resDicas = document.getElementById('res-dicas');
    const habitList = document.getElementById('habit-list');

    // Limpa o formulário ao carregar/recarregar a página
    healthForm.reset();

    healthForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nome = document.getElementById('nome').value.trim();
        const idadeRaw = document.getElementById('idade').value;
        const pesoRaw = document.getElementById('peso').value.replace(',', '.');
        const alturaRaw = document.getElementById('altura').value.replace(',', '.');
        const atividade = document.getElementById('atividade').value;
        const objetivo = document.getElementById('objetivo').value;

        const idade = parseInt(idadeRaw);
        let peso = parseFloat(pesoRaw);
        let altura = parseFloat(alturaRaw);

        if (!nome || isNaN(idade) || isNaN(peso) || isNaN(altura) || !atividade || !objetivo) {
            alert('Por favor, preencha todos os campos corretamente.');
            return;
        }

        
        if (altura > 3) {
            altura = altura / 100;
        }

        const imcNum = peso / (altura * altura);
        
        if (isNaN(imcNum) || !isFinite(imcNum)) {
            alert('Erro ao calcular o IMC. Verifique os valores inseridos.');
            return;
        }

        const imc = imcNum.toFixed(1);
        
        let classificacao = "";
        let classTag = "";
        let dicas = [];

        if (imc < 18.5) {
            classificacao = "Abaixo do peso";
            classTag = "alerta";
        } else if (imc >= 18.5 && imc <= 24.9) {
            classificacao = "Peso Normal";
            classTag = "normal";
        } else if (imc >= 25 && imc <= 29.9) {
            classificacao = "Sobrepeso";
            classTag = "alerta";
        } else {
            classificacao = "Obesidade";
            classTag = "perigo";
        }

        if (objetivo === 'emagrecer') {
            dicas.push({ titulo: "Déficit Calórico", texto: "Foque em consumir menos calorias do que gasta, priorizando proteínas e fibras." });
            
            if (atividade === 'sedentario' || atividade === 'leve') {
                dicas.push({ titulo: "Início Gradual", texto: "Comece com caminhadas de 30 min por dia para acelerar o metabolismo." });
            } else {
                dicas.push({ titulo: "Treino HIIT", texto: "Como você já é ativo, incorpore treinos de alta intensidade para queimar gordura." });
            }
        } 
        else if (objetivo === 'ganhar') {
            dicas.push({ titulo: "Superávit Calórico", texto: "Aumente o consumo de carboidratos complexos e proteínas para construção muscular." });
            
            if (atividade === 'moderado' || atividade === 'intenso') {
                dicas.push({ titulo: "Descanso Ativo", texto: "O músculo cresce no descanso. Certifique-se de dormir pelo menos 7-8 horas." });
            } else {
                dicas.push({ titulo: "Treino de Força", texto: "Priorize exercícios compostos como agachamento e levantamento terra." });
            }
        }
        else {
            dicas.push({ titulo: "Equilíbrio Nutricional", texto: "Mantenha uma dieta variada com foco em alimentos naturais (comida de verdade)." });
            dicas.push({ titulo: "Consistência", texto: "O segredo para manter o peso é a constância na atividade física que você já pratica." });
        }

        if (idade > 50) {
            dicas.push({ titulo: "Saúde Óssea", texto: "Aumente a ingestão de Cálcio e Vitamina D." });
        }

        const desafios = [
            "Beba 3 litros de água hoje.",
            "Substitua o elevador pelas escadas.",
            "Coma 3 porções de frutas diferentes.",
            "Durma 8 horas sem interrupções.",
            "Faça 15 minutos de meditação ou alongamento.",
            "Evite alimentos ultraprocessados o dia todo.",
            "Tire 30 minutos para um hobby que você ama."
        ];

        habitList.innerHTML = "";
        for (let i = 0; i < desafios.length; i++) {
            const li = document.createElement('li');
            li.className = 'habit-item';
            li.innerHTML = `<span class="habit-day">Dia ${i + 1}</span> <span>${desafios[i]}</span>`;
            habitList.appendChild(li);
        }

        resNome.textContent = nome;
        resImc.textContent = imc;
        resClassificacao.textContent = classificacao;
        resClassificacao.className = `classificacao-tag ${classTag}`;
        
        resDicas.innerHTML = "";
        dicas.forEach(dica => {
            const div = document.createElement('div');
            div.className = 'dica-card';
            div.innerHTML = `<strong>${dica.titulo}</strong><p>${dica.texto}</p>`;
            resDicas.appendChild(div);
        });

        formSection.classList.add('fade-out');
        
        setTimeout(() => {
            formSection.classList.add('hidden');
            formSection.classList.remove('fade-out');
            
            resultSection.classList.remove('hidden');
            resultSection.classList.add('fade-out');
            
        
            window.scrollTo({ top: 0, behavior: 'smooth' });
           
            resultSection.offsetHeight;
            
            resultSection.classList.remove('fade-out');
            resultSection.classList.add('fade-in');
        }, 400);
    });

    btnVoltar.addEventListener('click', () => {
        resultSection.classList.add('fade-out');
        
        setTimeout(() => {
            // Limpa o formulário para um novo cálculo
            healthForm.reset();

            resultSection.classList.add('hidden');
            resultSection.classList.remove('fade-out');
            resultSection.classList.remove('fade-in');
            
            formSection.classList.remove('hidden');
            formSection.classList.add('fade-out');
            
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            formSection.offsetHeight;
            
            formSection.classList.remove('fade-out');
            formSection.classList.add('fade-in');
        }, 400);
    });
});
