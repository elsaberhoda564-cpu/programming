let score = 0;
let answeredQuestions = 0;
const totalQuestions = 3;

function handleQuiz(button, status) {
    // منع الضغط على أزرار نفس السؤال مرة أخرى
    const parent = button.parentElement;
    const buttons = parent.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.style.pointerEvents = 'none');

    if (status === 'correct') {
        button.classList.add('correct');
        score++;
    } else {
        button.classList.add('wrong');
    }

    answeredQuestions++;

    // إظهار النتيجة النهائية بعد حل كل الأسئلة
    if (answeredQuestions === totalQuestions) {
        const resultDiv = document.getElementById('final-result');
        resultDiv.innerHTML = `نتيجة الاختبار: ${score} من ${totalQuestions} 🎓`;
        if (score === totalQuestions) {
            resultDiv.innerHTML += "<br>ممتاز! لقد اجتزتِ الدورة بنجاح 🎉";
        }
    }
}