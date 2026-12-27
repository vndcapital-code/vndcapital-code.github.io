// Nội dung bổ sung cho các trang lĩnh vực (đoạn giới thiệu thêm + hỏi đáp), gộp vào S theo id
const T='078 555 2222', M='vndc@622.vn';
const X={
 'van-tai':{
  m:['VND Capital là công ty sở hữu và cho thuê xe có gắn động cơ, tập trung vào xe tải và đầu kéo container phục vụ chở hàng hóa đường bộ. Khách hàng có thể thuê xe để tự vận hành hoặc thuê kèm dịch vụ chở hàng theo tuyến.','Trụ sở ở Hải Phòng giúp xe thuận tiện nhận hàng container ra vào cảng và đi các tỉnh miền Bắc. Mỗi hợp đồng ghi rõ loại xe, thời hạn, phạm vi sử dụng và trách nhiệm hai bên để không phát sinh tranh chấp.'],
  f:[['VND Capital cho thuê những loại xe nào?','Xe tải chở hàng và đầu kéo kèm rơ moóc container 20 feet, 40 feet. Loại xe cụ thể còn trống sẽ được báo khi anh chị gọi hoặc nhắn Zalo '+T+'.'],
     ['Thuê xe theo chuyến, theo ngày hay theo tháng?','Cả ba hình thức. Hàng đi lẻ tẻ nên thuê theo chuyến; hàng đều đặn hằng tuần thường có lợi hơn khi thuê theo tháng.'],
     ['Cần chuẩn bị gì để được báo giá thuê xe?','Loại hàng, khối lượng hoặc kích thước container, điểm đi, điểm đến, ngày cần xe và hàng có cần đóng rút ở cảng hay không.'],
     ['Có nhận chở hàng ra vào cảng Hải Phòng không?','Có. Anh chị báo cảng hoặc khu công nghiệp lấy hàng, giờ hẹn và loại container để được xếp xe phù hợp.'],
     ['Liên hệ thuê xe tải, xe container ở đâu?','Gọi hoặc nhắn Zalo '+T+', hoặc gửi email '+M+'.']]},
 'vnd-home':{
  m:['VND Home là thương hiệu thiết kế và thi công nội thất của VND Capital. Một đầu mối lo từ bản vẽ, chọn vật liệu, sản xuất đồ gỗ đến lắp đặt hoàn thiện, nên chủ nhà không phải làm việc với nhiều bên.','Mẫu thiết kế và hình ảnh công trình của VND Home được cập nhật trên website riêng vndhome.622.vn.'],
  f:[['VND Home là gì?','VND Home là thương hiệu thiết kế, thi công nội thất thuộc Công ty TNHH VND Capital.'],
     ['VND Home nhận thiết kế những công trình nào?','Nội thất nhà phố, căn hộ chung cư và văn phòng.'],
     ['Có được xem thiết kế trước khi làm không?','Có. Anh chị duyệt phương án thiết kế và báo giá chi tiết rồi mới ký hợp đồng sản xuất.'],
     ['Xem mẫu nội thất của VND Home ở đâu?','Trên website vndhome.622.vn, hoặc nhắn Zalo '+T+' để được gửi mẫu phù hợp.']]},
 'kien-truc':{
  m:['Kiến Trúc VND là thương hiệu thiết kế kiến trúc và thi công xây dựng của VND Capital, nhận nhà phố, biệt thự và nhà xưởng. Phương án thiết kế đi kèm dự toán để chủ nhà biết trước tổng chi phí trước khi khởi công.','Công trình được thi công theo tiến độ đã thống nhất, nghiệm thu từng giai đoạn, và có thể làm tiếp phần nội thất với VND Home trong cùng một đầu mối.'],
  f:[['Kiến Trúc VND là gì?','Kiến Trúc VND là thương hiệu thiết kế, thi công xây dựng thuộc Công ty TNHH VND Capital.'],
     ['Kiến Trúc VND nhận thiết kế và xây những loại công trình nào?','Nhà phố, biệt thự, nhà xưởng và các công trình dân dụng khác.'],
     ['Có làm dự toán trước khi xây không?','Có. Sau khi chốt phương án thiết kế, Kiến Trúc VND lập dự toán chi phí để anh chị cân đối ngân sách trước khi ký hợp đồng thi công.'],
     ['Có thể làm cả xây dựng lẫn nội thất không?','Có. Phần xây dựng do Kiến Trúc VND làm, phần nội thất do VND Home làm, cùng một đầu mối VND Capital.'],
     ['Liên hệ thiết kế, xây nhà thế nào?','Gọi hoặc nhắn Zalo '+T+', hoặc gửi email '+M+' kèm vị trí khu đất và nhu cầu.']]},
 'bat-dong-san':{
  m:['VND Capital kinh doanh bất động sản theo mã ngành 6810: cho thuê, mua bán nhà ở, căn hộ, đất và mặt bằng thuộc quyền sở hữu, quyền sử dụng của công ty hoặc do công ty đi thuê.','Mọi giao dịch đều có hợp đồng ghi rõ giá, thời hạn, tiền cọc, cách thanh toán và tình trạng tài sản khi bàn giao.'],
  f:[['VND Capital có cho thuê căn hộ, nhà ở không?','Có. Anh chị cho biết khu vực, diện tích và ngân sách để được giới thiệu tài sản đang trống.'],
     ['Có cho thuê mặt bằng kinh doanh không?','Có, tùy tài sản đang có. Gọi hoặc nhắn Zalo '+T+' để hỏi mặt bằng phù hợp.'],
     ['Ký hợp đồng thuê nhà cần những giấy tờ gì?','Thường cần giấy tờ tùy thân của bên thuê. Hợp đồng ghi rõ giá thuê, thời hạn, tiền cọc, kỳ thanh toán và danh sách tài sản bàn giao.'],
     ['Liên hệ hỏi mua, thuê bất động sản ở đâu?','Gọi hoặc nhắn Zalo '+T+', hoặc gửi email '+M+'.']]},
 'tu-van':{
  m:['VND Capital tư vấn từ chính kinh nghiệm vận hành nhiều mảng kinh doanh của mình: vận tải, nội thất, xây dựng, phần mềm và bán hàng online. Lời khuyên vì vậy gắn với việc làm được ngay, không dừng ở lý thuyết.','Các chủ đề thường gặp: chuẩn hóa quy trình để chủ doanh nghiệp bớt phải làm tay, xây kênh bán hàng online trên nhiều nền tảng, và chọn hoặc viết phần mềm quản lý phù hợp.'],
  f:[['VND Capital tư vấn quản lý cho ai?','Doanh nghiệp nhỏ và vừa, hộ kinh doanh muốn vận hành gọn hơn hoặc mở rộng bán hàng online.'],
     ['Tư vấn kinh doanh online đa nền tảng gồm những gì?','Chọn kênh phù hợp (website, sàn thương mại điện tử, mạng xã hội), cách quản lý đơn hàng và khách hàng từ nhiều kênh về một chỗ.'],
     ['Có tư vấn đưa phần mềm vào quản lý không?','Có. VND Capital giúp chọn phần mềm có sẵn phù hợp, hoặc viết phần mềm riêng khi doanh nghiệp có quy trình đặc thù.'],
     ['Liên hệ tư vấn thế nào?','Gọi hoặc nhắn Zalo '+T+', hoặc gửi email '+M+' mô tả vấn đề doanh nghiệp đang gặp.']]},
 'thiet-bi':{
  m:['VND Capital cho thuê máy móc, thiết bị và đồ dùng hữu hình khác theo mã ngành 7730, phục vụ doanh nghiệp, công trình và nhu cầu ngắn hạn.','Thuê thay vì mua giúp doanh nghiệp không phải bỏ vốn lớn một lần, không lo bảo quản khi không dùng, và đổi loại thiết bị khi nhu cầu thay đổi.'],
  f:[['VND Capital cho thuê những thiết bị nào?','Máy móc, thiết bị và đồ dùng hữu hình khác tùy loại đang có. Gọi hoặc nhắn Zalo '+T+' để hỏi thiết bị cụ thể.'],
     ['Thời gian thuê tối thiểu là bao lâu?','Tùy loại thiết bị, có thể thuê theo ngày hoặc theo tháng. Điều kiện cụ thể ghi trong báo giá.'],
     ['Thuê thiết bị có cần đặt cọc không?','Thường có, mức cọc tùy giá trị thiết bị và được ghi rõ trong hợp đồng.'],
     ['Liên hệ thuê máy móc, thiết bị ở đâu?','Gọi hoặc nhắn Zalo '+T+', hoặc gửi email '+M+'.']]}
};
module.exports=S=>{for(const x of S){const e=X[x.id];if(!e)continue;if(e.m&&!x.m)x.m=e.m;if(e.f&&!x.f)x.f=e.f;}return S;};
