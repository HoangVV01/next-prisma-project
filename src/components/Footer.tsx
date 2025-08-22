export function Footer() {
  return (
    <footer className="bg-gray-50 py-12 mt-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* VNPAY Training Logo */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold">
            <span className="text-red-500">VN</span><span className="text-blue-600">PAYTRAINING</span>
          </h2>
        </div>

        {/* Newsletter Info */}
        <div className="mb-4">
          <p className="text-gray-600 text-sm leading-relaxed">
            Các bản tin, bài viết được gửi đến Email cá nhân của toàn thể cán bộ nhân viên VNPAY
          </p>
        </div>

        {/* Contact Info */}
        <div className="mb-4">
          <p className="text-gray-600 text-sm">
            Mọi góp ý, ý tưởng đóng góp liên quan đến hoạt động đào tạo vui lòng gửi đến{" "}
            <a href="mailto:daotao@vnpay.vn" className="text-blue-600 hover:text-blue-800">
              daotao@vnpay.vn
            </a>
          </p>
        </div>

        {/* Department Info */}
        <div>
          <p className="text-gray-600 text-sm">
            Đơn vị thực hiện: <span className="text-blue-600 font-medium">Bộ phận Đào tạo - Phòng Nhân sự</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
