// Tiến độ ôn tập của các khóa 01 - 02 (Retail, FNB, Salon, Hotel) sau khi chia lại khóa học ngày 24/12/2026.
// - Chỉ tính những bài đang có trong khóa, nên chứng chỉ không mở nhờ bài cũ đã chuyển đi.
// - Bài đổi tên hoặc đổi khóa (01 <-> 02) vẫn giữ kết quả đã đạt của học viên.
// Khi đổi tên một bài trên Sheet MCQ: thêm dòng "tên cũ": "tên mới" vào DOI_TEN.
(function () {
    const DOI_TEN = {
            "Retail": {
                    "Tổng Quan Các Nhóm Giải Pháp KiotViet": "Tổng quan các nhóm giải pháp KiotViet",
                    "Bước 1 – Thêm mới hàng hóa": "Bước 1 - Thêm mới hàng hóa",
                    "Bước 2 – Nhập hàng": "Bước 2 - Nhập hàng",
                    "Bước 3 – Bán hàng": "Bước 3 - Bán hàng",
                    "Bước 4 – Trả hàng": "Bước 4 - Trả hàng",
                    "Bước 5 – Quản lý công nợ": "Bước 5 - Quản lý công nợ",
                    "Bước 6 – Theo dõi Báo cáo": "Bước 6 - Theo dõi báo cáo",
                    "Hàng Combo – Đóng gói": "Hàng combo - đóng gói",
                    "Hàng hóa Lô – Hạn sử dụng": "Hàng hóa Lô-HSD",
                    "Bảo hành, Bảo trì": "Bảo hành, bảo trì",
                    "Quản lý Nhà cung cấp": "Nhà cung cấp",
                    "Quản lý Chi phí nhập hàng": "Chi phí nhập hàng",
                    "Thanh toán VietQRPay - VietQRGlobal (QR NAPAS)": "Thanh toán VietQRGlobal - NAPAS",
                    "Quản lý Nhân viên": "Quản lý nhân viên",
                    "Quản lý Hoa hồng": "Quản lý hoa hồng",
                    "Quản lý Người dùng": "Quản lý người dùng",
                    "Đăng nhập": "Thiết lập Đăng nhập",
                    "Quản lý Chi nhánh": "Quản lý chi nhánh",
                    "Quản lý Kho hàng": "Quản lý kho hàng",
                    "Cài đặt Thông báo trên điện thoại": "Cài đặt thông báo trên điện thoại",
                    "Quản lý Mẫu in": "Quản lý mẫu in",
                    "Máy POS Android KiotViet": "Máy POS Android",
                    "Màn hình hiển thị QR": "Màn hiển thị QR",
                    "Website Bán Hàng": "KiotViet Web - Website cửa hàng",
                    "Ngành Điện thoại – Điện máy": "Ngành Điện thoại",
                    "Tích hợp Hãng vận chuyển": "Tích hợp Hãng vận chuyển (KShip)",
                    "Kết nối tài khoản hãng vận chuyển (FW)": "Kết nối Tài khoản riêng của Hãng vận chuyển (FW)",
                    "Quản lý Khách hàng": "Khách hàng",
                    "Kết nối Sàn Thương mại điện tử": "Kết nối Sàn TMĐT"
            },
            "FNB": {
                    "Bước 1: Khởi tạo Phòng bàn": "Bước 1 - Khởi tạo phòng bàn",
                    "Bước 2: Thiết lập Menu": "Bước 2 - Thiết lập Menu",
                    "Bước 3: Thiết lập số tài khoản": "Bước 3 - Thiết lập Số tài khoản",
                    "Bước 4: Nhận gọi món": "Bước 4 - Nhận gọi món",
                    "Bước 5: Thanh toán": "Bước 5 - Thanh toán",
                    "Thiết lập bảng giá": "Thiết lập giá",
                    "Quản lý Phòng/bàn": "Quản lý phòng bàn",
                    "Ứng dụng KiotViet Thu ngân (Máy tính)": "Ứng dụng KiotViet Thu ngân trên Máy tính",
                    "Quản lý Thu khác": "Thu khác",
                    "Quản lý Nhà cung cấp": "Nhà cung cấp",
                    "Trang Tổng quan": "Tổng quan",
                    "Quản lý Nhân viên": "Quản lý nhân viên",
                    "Quản lý Hoa hồng": "Quản lý hoa hồng",
                    "Đăng nhập": "Thiết lập Đăng nhập",
                    "Xóa dữ liệu cửa hàng": "Đặt lịch xóa giao dịch và thu chi",
                    "Máy In Hóa Đơn": "Máy in hóa đơn",
                    "Máy In Chế Biến": "Máy in chế biến",
                    "Màn Hình Hiển Thị QR": "Màn hiển thị QR",
                    "Quản lý Khách hàng": "Khách hàng",
                    "Quản lý khuyến mại": "Khuyến mại",
                    "Gửi tin nhắn ZNS": "Tin nhắn ZNS",
                    "KiotViet Web": "KiotViet Web - Website cửa hàng",
                    "Thực đơn điện tử trên Zalo Mini App": "Thực đơn điện tử Zalo Mini App",
                    "Tích hợp ShopeeFood": "Kết nối ShopeeFood",
                    "Tích hợp GrabFood": "Kết nối Grabfood",
                    "Phát hành Hóa đơn điện tử trên KiotViet": "Phát hành Hóa đơn điện tử (Từ PMBH KiotViet FNB)"
            },
            "Salon": {
                    "Tổng Quan Các Nhóm Giải Pháp KiotViet": "Tổng quan các nhóm giải pháp KiotViet",
                    "Bước 1 – Khởi tạo dữ liệu": "Bước 1 - Khởi tạo dữ liệu",
                    "Bước 2 – Quản lý nhân viên": "Bước 2 - Quản lý nhân viên",
                    "Bước 3 – Thêm mới lịch hẹn": "Bước 3 - Thêm mới lịch hẹn",
                    "Bước 4 – Tư vấn bán hàng": "Bước 4 - Tư vấn bán hàng",
                    "Bước 5 – Quản lý tài chính": "Bước 5 - Quản lý tài chính",
                    "Bước 6 – App KiotViet Salon": "Bước 6 - App KiotViet Salon",
                    "Danh mục Hàng hóa": "Danh sách hàng hóa",
                    "Quản lý Vị trí/Phòng": "Thiết lập vị trí - phòng",
                    "Quản lý Hóa đơn": "Hóa đơn",
                    "Quản lý Thu khác": "Thu khác",
                    "Thiết lập Tiền tệ": "Thiết lập tiền tệ",
                    "Quản lý Khách hàng": "Khách hàng",
                    "Quản lý Nhân viên": "Quản lý nhân viên",
                    "Quản lý Hoa hồng": "Quản lý hoa hồng",
                    "Quản lý Nhà cung cấp": "Nhà cung cấp",
                    "Chi phí Nhập hàng": "Chi phí nhập hàng",
                    "Quản lý Người dùng": "Quản lý người dùng",
                    "Quản lý Chi nhánh": "Quản lý chi nhánh",
                    "Cài đặt Thông báo trên Điện thoại": "Cài đặt thông báo trên điện thoại",
                    "Quản lý Mẫu in": "Quản lý mẫu in",
                    "Máy In Hóa Đơn": "Máy in hóa đơn",
                    "Máy in tem mã": "Máy in tem nhãn",
                    "Máy Quét Mã Vạch": "Máy quét mã vạch",
                    "Màn Hình Hiển Thị QR": "Màn hiển thị QR",
                    "Ngăn Kéo Đựng Tiền": "Ngăn kéo đựng tiền",
                    "Quản lý Khuyến mại": "Khuyến mại",
                    "Quản lý Voucher": "Voucher",
                    "Gửi tin nhắn Zalo (ZNS)": "Gửi tin Zalo tự động (báo có hoá đơn, nhắc hẹn)",
                    "Website cửa hàng": "KiotViet Web - Website cửa hàng",
                    "Ứng dụng Hi Kiot": "App Hội viên HiKiot",
                    "Giải pháp quản lý Phòng khám": "Giải pháp quản lý phòng khám",
                    "Giá bán sau thuế": "Giá bán sau thuế (PP Khấu trừ)"
            },
            "Hotel": {
                    "Bước 1: Khởi tạo dữ liệu": "Bước 1 - Khởi tạo dữ liệu",
                    "Bước 2: Đặt phòng": "Bước 2 - Đặt phòng",
                    "Bước 3: Nhận phòng": "Bước 3 - Nhận phòng",
                    "Bước 4: Trả phòng": "Bước 4 - Trả phòng",
                    "Bước 5: Trạng thái phòng": "Bước 5 - Trạng thái phòng",
                    "Bước 6: Báo cáo": "Bước 6 - Báo cáo",
                    "Quản lý Hạng phòng/Phòng": "Quản lý hạng phòng",
                    "Quản lý Đặt phòng": "Đặt phòng",
                    "Tính năng Thuê theo tháng": "Hình thức thuê tháng",
                    "Quản lý Hóa đơn": "Hóa đơn",
                    "Quản lý Thu khác": "Thu khác",
                    "Cập nhật trạng thái buồng phòng": "Tình trạng buồng phòng",
                    "Quản lý Hàng dịch vụ": "Quản lý hàng dịch vụ",
                    "Quản lý Nhà cung cấp": "Nhà cung cấp",
                    "Quản lý chi phí nhập hàng": "Chi phí nhập hàng",
                    "Danh sách hàng hóa": "Danh mục hàng hóa",
                    "Quản lý Khách hàng": "Khách hàng",
                    "Gửi email tự động": "Email Xác nhận đặt phòng",
                    "Gửi tin Zalo tự động": "Tin nhắn ZNS",
                    "Channel Manager - Tích hợp kênh OTAs": "Channel Manager",
                    "Website khách sạn": "KiotViet Web - Website khách sạn",
                    "Quản lý Nhân viên": "Quản lý nhân viên",
                    "Thiết lập khách sạn": "Thiết lập cửa hàng",
                    "Đăng nhập": "Thiết lập đăng nhập",
                    "Giới thiệu Khách hàng": "Giới thiệu khách hàng",
                    "Tích hợp thẻ từ": "Quản lý thẻ từ",
                    "Máy In Hóa Đơn": "Máy in hóa đơn",
                    "Máy in tem mã": "Máy in tem nhãn",
                    "Máy Quét Mã Vạch": "Máy quét mã vạch",
                    "Màn Hình Hiển Thị QR": "Màn hiển thị QR",
                    "Ngăn Kéo Đựng Tiền": "Ngăn kéo đựng tiền",
                    "Giá bán đã bao gồm thuế": "Giá bán sau thuế",
                    "Cập nhật Đặt phòng": "Cập nhật đặt phòng",
                    "Hàng hóa thường": "Quản lý sản phẩm",
                    "Hàng dịch vụ": "Quản lý hàng dịch vụ"
            }
    };

    function tenBai(nhan) {
        return String(nhan || '').normalize('NFC').trim()
            .replace(/^(Retail|FNB|Salon|Hotel)\s*0[12]\s*[-–—:]\s*/i, '').trim();
    }

    function docDanhSach(khoa) {
        try {
            const ds = JSON.parse(localStorage.getItem('KiotViet_Passed_Categories_' + khoa) || '[]');
            return Array.isArray(ds) ? ds : [];
        } catch (e) {
            return [];
        }
    }

    // Trang Sales (kiotviet-*.html) và trang khóa 01 trước đây lưu chứng chỉ chung một khóa.
    // Chuyển chứng chỉ "Đào tạo chuyên ngành" về khóa riêng của trang Sales.
    ['Retail', 'FNB', 'Salon', 'Hotel'].forEach(function (nganh) {
        const chung = 'KiotViet_Issued_Certificate_' + nganh + ' 01';
        const rieng = 'KiotViet_Issued_Certificate_' + nganh + ' Sales';
        try {
            const luu = localStorage.getItem(chung);
            const ten = luu ? String((JSON.parse(luu) || {}).courseName || '') : '';
            if (ten.normalize('NFC').startsWith('Đào tạo chuyên ngành')) {
                if (!localStorage.getItem(rieng)) localStorage.setItem(rieng, luu);
                localStorage.removeItem(chung);
            }
        } catch (e) { /* dữ liệu cũ hỏng: để trang tự xử lý */ }
    });

    window.KVTienDo = {
        layBaiDaDat: function (sheetName, danhSachBai) {
            const nganh = sheetName.split(' ')[0];
            const doiTen = DOI_TEN[nganh] || {};
            const daDat = new Set();
            [nganh + ' 01', nganh + ' 02'].forEach(function (khoa) {
                docDanhSach(khoa).forEach(function (nhan) {
                    const ten = tenBai(nhan);
                    daDat.add(ten);
                    if (doiTen[ten]) daDat.add(doiTen[ten]);
                });
            });
            return danhSachBai.filter(function (nhan) { return daDat.has(tenBai(nhan)); });
        }
    };
})();
