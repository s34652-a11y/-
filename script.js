ocument.addEventListener('DOMContentLoaded', function () {
    const text = "สวัสดีครับ ผมสมชาย เป็นนักพัฒนาเว็บไซต์...";
    const target = document.getElementById('typing-text'); // อย่าลืมใส่ id="typing-text" ที่ HTML
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            target.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100); // ความเร็วในการพิมพ์ (มิลลิวินาที)
        }
    }
    
    if(target) typeWriter();
});
