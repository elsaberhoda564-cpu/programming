// تأثير ظهور العناصر تدريجياً عند التمرير (Scroll Animation)
document.addEventListener("DOMContentLoaded", function() {
    const cards = document.querySelectorAll('.card');
    
    // إظهار الكروت بترتيب جميل
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('reveal');
        }, 200 * (index + 1));
    });

    // إضافة تأثير الضغط على الزر
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.style.transform = "scale(0.95)";
        });
    });

    // رسالة ترحيب بسيطة في الكونسول (للاحترافية)
    console.log("%cمرحباً بك في مدونة هدى الصابر التقنية!", "color: #0984e3; font-size: 20px; font-weight: bold;");
});
// وظيفة التحقق من الإجابة
function checkAnswer(isCorrect, button) {
    // جلب كل الأزرار في هذا السؤال وتعطيلها بعد الإجابة
    const options = button.parentElement.querySelectorAll('.quiz-btn');
    const feedback = button.parentElement.nextElementSibling;

    options.forEach(opt => opt.style.pointerEvents = 'none');

    if (isCorrect) {
        button.classList.add('correct');
        feedback.innerHTML = "إجابة رائعة! ✅ أنتِ متميزة في تكنولوجيا التعليم.";
        feedback.style.color = "#10b981";
    } else {
        button.classList.add('wrong');
        feedback.innerHTML = "للأسف إجابة خاطئة ❌، حاولي مراجعة الدرس مرة أخرى.";
        feedback.style.color = "#ef4444";
    }
}