// ====================== CẤU HÌNH NGÀY THI ======================
// Mỗi kỳ thi có thể có nhiều đợt. Chỉ cần thêm/bớt ngày trong mảng dates
const exams = {
    hsg: {
        dates: [
            "2026-12-09T00:00:00+07:00"          // HSG thường chỉ có 1 đợt
        ]
    },
    hsa: {
        dates: [
            "2027-03-01T00:00:00+07:00",
            // Thêm các đợt khác của HSA ở đây nếu có
            // "2027-03-15T00:00:00+07:00",
            // "2027-03-29T00:00:00+07:00",
        ]
    },
    tsa: {
        dates: [
            "2027-01-16T00:00:00+07:00",         // Đợt 1
            "2027-03-20T00:00:00+07:00",         // Đợt 2
            "2027-05-23T00:00:00+07:00"          // Đợt 3
        ]
    },
    spt: {
        dates: [
            "2027-05-23T00:00:00+07:00",         // Đợt 1
            "2027-05-30T00:00:00+07:00"          // Đợt 2
        ]
    },
    thpt: {
        dates: [
            "2027-06-11T00:00:00+07:00"
        ]
    },
    qda: {
        dates: [
            "2027-06-15T00:00:00+07:00"
        ]
    }
};

// ====================== HÀM ĐẾM NGƯỢC ======================
function initCountdown(prefix) {
    const elDays = document.getElementById(`${prefix}-days`);
    const elHours = document.getElementById(`${prefix}-hours`);
    const elMinutes = document.getElementById(`${prefix}-minutes`);
    const elSeconds = document.getElementById(`${prefix}-seconds`);
    const elContainer = document.getElementById(`${prefix}-countdown`);
    const elMsg = document.getElementById(`${prefix}-msg`);

    // Chuyển tất cả ngày thành timestamp và sắp xếp tăng dần
    const timestamps = exams[prefix].dates
        .map(d => new Date(d).getTime())
        .sort((a, b) => a - b);

    function update() {
        const now = Date.now();

        // Tìm đợt gần nhất còn lại (ngày > hiện tại)
        const nextDate = timestamps.find(ts => ts > now);

        // Nếu không còn đợt nào → hiện thông báo kết thúc
        if (!nextDate) {
            elContainer.style.display = "none";
            elMsg.style.display = "block";
            elMsg.innerText = "Kỳ thi đã kết thúc";
            return true; // dừng interval
        }

        // Còn đợt → đếm ngược
        elContainer.style.display = "flex";
        elMsg.style.display = "none";

        const diff = nextDate - now;

        const d = Math.floor(diff / (1000 * 60 * 60 * 24));
        const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        elDays.innerText = d < 10 ? "0" + d : d;
        elHours.innerText = h < 10 ? "0" + h : h;
        elMinutes.innerText = m < 10 ? "0" + m : m;
        elSeconds.innerText = s < 10 ? "0" + s : s;

        return false;
    }

    // Chạy lần đầu ngay
    if (update()) return;

    // Cập nhật mỗi giây
    const interval = setInterval(() => {
        if (update()) clearInterval(interval);
    }, 1000);
}

// ====================== KHỞI CHẠY ======================
initCountdown("hsg");
initCountdown("hsa");
initCountdown("tsa");
initCountdown("spt");
initCountdown("thpt");
initCountdown("qda");
