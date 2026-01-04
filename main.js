function clock() {
    
    // new Date(); là nó lấy thông tin ngày & giờ hiện tại trên máy người dùng (máy đang chạy code)
    // ở đây xài let là do có gán lại các biến 
    // getHours() là phương thức trả về số giờ dạng số từ 0 tới 23 thì do có new Date() nên nó trả về giờ hiện tại
    // tương tự getMinutes(), getSeconds() giống trên mà trả về phút, giây từ 0 tới 59
    let gio = new Date().getHours();
    let phut = new Date().getMinutes();
    let giay = new Date().getSeconds();
    
    // thì này á thì thêm số 0 phía trước mấy số 1 chữ số cho nó đẹp
    // logic là như thế này gio, phut, giay dưới 10 thì thêm 0 phía trước còn không thì thôi không thêm
    // `0${gio}` thì này là kiểu nhúng biến vô chuỗi bọc trong `` biến ở đây khi sử dụng thì ${biến}
    gio = gio < 10 ? `0${gio}` : gio;
    phut = phut < 10 ? `0${phut}` : phut;
    giay = giay < 10 ? `0${giay}` : giay;

    // này là nó lấy phần tử html có id tương ứng gán nội dung vô theo biến tương ứng
    document.getElementById("gio").textContent = gio;
    document.getElementById("phut").textContent = phut;
    document.getElementById("giay").textContent = giay;
}

// setInterval là hàm có sẵn của js dùng để chạy lặp lại một đoạn code theo chu kỳ thời gian cố định
// thì ở đây là chạy hàm clock phía trên thời gian lặp lại là 1000 mili giây (do nó dùng đơn vị vậy) thì bằng 1 giây lý do mỗi giây lặp lại là do mỗi lần thay đổi thì qua 1 giây set này lớn hơn 1000 thì khi thay đổi ví dụ đang 55 nhảy tới 57 nhở hơn thì sẽ trùng số mỗi lần thay đổi
setInterval(clock, 1000);