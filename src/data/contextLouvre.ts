export interface ArtworkContext {
  era: string;
  artistBio: string;
  historicalContext: string;
  bookConnection: string;
}

export const LOUVRE_CONTEXT: Record<string, ArtworkContext> = {
  'botticelli-venus': {
    era: 'Phục Hưng Sơ Kỳ (Quattrocento) · Florence, Ý',
    artistBio:
      'Sandro Botticelli (1445–1510) là danh họa lớn nhất của Florence cuối thế kỷ XV, nổi tiếng với *Sự ra đời của Thần Vệ Nữ* và *Mùa Xuân*. Cuối đời, chịu ảnh hưởng của tu sĩ cực đoan Savonarola, ông từng tự tay đốt bỏ nhiều tác phẩm thần thoại của mình và chìm vào lãng quên suốt gần 400 năm trước khi được tôn vinh trở lại.',
    historicalContext:
      'Vẽ vào thời hoàng kim của dòng họ Medici tại Florence, khi tư tưởng Nhân văn (Humanism) phục hưng vẻ đẹp thần thoại Hy Lạp – La Mã cổ đại. Bức bích họa vốn trang trí tường biệt thự Villa Lemmi nhân lễ cưới quý tộc năm 1486, sau được bóc tách chuyển lên vải đưa về Louvre.',
    bookConnection:
      'Mở màn hành trình 52 tuần: trước khi bước vào chiều sâu tâm lý của Phục Hưng Cực Thịnh (Tuần 2 – Leonardo), Dadé chọn nét vẽ trong sáng của Botticelli để dạy Mona bài học nền tảng đầu tiên: biết mở lòng đón nhận món quà của cuộc đời.',
  },
  'davinci-mona-lisa': {
    era: 'Phục Hưng Cực Thịnh (High Renaissance) · Florence, Ý',
    artistBio:
      'Leonardo da Vinci (1452–1519) là hình mẫu tối thượng của "con người Phục Hưng": họa sĩ, nhà giải phẫu học, kỹ sư, nhà quang học thuận tay trái viết chữ ngược. Ông để lại chưa đầy 20 bức tranh hoàn chỉnh nhưng mỗi tác phẩm đều làm thay đổi lịch sử mỹ thuật.',
    historicalContext:
      'Đầu thế kỷ XVI, hội họa bước từ đường nét phẳng sang chiều sâu không gian và tâm lý sống động. Leonardo nghiên cứu hàng chục thi thể để hiểu cơ mặt và ánh sáng, từ đó sáng tạo kỹ thuật *sfumato* (tạo chuyển sắc mềm như khói). Cuối đời ông mang bức tranh sang Pháp theo lời mời vua François I.',
    bookConnection:
      'Tiếp nối nét viền rõ ràng của Botticelli (Tuần 1), Leonardo làm tan biến mọi đường biên cứng nhắc bằng *sfumato*. Từ cử chỉ đón nhận ở Tuần 1, Mona tiến tới bài học về sự bí ẩn và sức lan tỏa của nụ cười ở Tuần 2.',
  },
  'raphael-belle-jardiniere': {
    era: 'Phục Hưng Cực Thịnh · Florence & Rome, Ý',
    artistBio:
      'Raphaël (Raffaello Sanzio, 1483–1520) là "chàng hoàng tử của hội họa" — nổi tiếng không chỉ bởi tài năng thiên bẩm mà còn bởi tính cách hòa nhã, được cả giáo hoàng lẫn giới nghệ sĩ yêu mến. Ông qua đời đột ngột đúng sinh nhật tuổi 37 nhưng kịp để lại chuẩn mực cổ điển suốt nhiều thế kỷ.',
    historicalContext:
      'Trong thập niên 1500 tại Florence, Raphaël trẻ tuổi say mê học hỏi đồng thời cả bố cục kim tự tháp của Leonardo da Vinci lẫn hình khối uy lực của Michelangelo, rồi dung hòa hai cực đối lập ấy thành vẻ đẹp trong trẻo, cân bằng tuyệt đối.',
    bookConnection:
      'Nếu Leonardo (Tuần 2) mang đến sự mơ hồ bí ẩn thì Raphaël (Tuần 3) mang lại sự trong sáng và điềm tĩnh hài hòa — khép lại bộ ba chuẩn mực kinh điển của hội họa Florence trước khi Dadé dẫn Mona sang sắc màu rực rỡ của Venice (Tuần 4).',
  },
  'titian-concert-champetre': {
    era: 'Phục Hưng Venice · Cộng hòa Venice, Ý',
    artistBio:
      'Titien (Tiziano Vecellio, k. 1488–1576) là bậc thầy vĩ đại nhất của trường phái Venice, sống thọ gần 90 tuổi và là họa sĩ hoàng gia được Hoàng đế Charles V sùng kính. Ông nổi tiếng với bảng màu rực rỡ ấm áp và cách dùng sơn dầu giàu cảm xúc.',
    historicalContext:
      'Thế kỷ XVI chứng kiến cuộc tranh luận kinh điển giữa hai kinh đô nghệ thuật Ý: Florence tôn thờ *disegno* (hình họa, đường nét trí tuệ như Botticelli, Leonardo, Raphaël), còn Venice tôn thờ *colore* (sắc màu, ánh sáng và cảm giác giác quan).',
    bookConnection:
      'Bước ngoặt sau 3 tuần đầu theo trường phái Florence: Dadé đưa Mona sang Venice để thấy hội họa không chỉ có đường nét và bố cục cân đối (Tuần 3), mà còn có sức sống rực cháy của sắc màu và âm nhạc (Tuần 4).',
  },
  'michelangelo-dying-slave': {
    era: 'Phục Hưng Cực Thịnh · Florence & Rome, Ý',
    artistBio:
      'Michel-Ange (Michelangelo Buonarroti, 1475–1564) là nhà điêu khắc, họa sĩ trần nhà nguyện Sistine và kiến trúc sư thiên tài. Khác với Raphaël hòa nhã, ông sống cô độc, khắc nghiệt với bản thân, tự nhận mình trước hết là một "nhà điêu khắc đá cẩm thạch".',
    historicalContext:
      'Bức tượng được tạc năm 1513–1515 cho dự án lăng mộ khổng lồ của Giáo hoàng Julius II — dự án đầy sóng gió kéo dài 40 năm mà Michelangelo gọi là "bi kịch của đời tôi". Kỹ thuật để dang dở (*non-finito*) trở thành dấu ấn biểu đạt sự giằng xé nội tâm.',
    bookConnection:
      'Sau 4 tuần ngắm tranh phẳng, Dadé đưa Mona xuống phòng điêu khắc ba chiều để cảm nhận sức nặng vật chất và sự giằng xé giữa thể xác – tâm hồn, tạo đối trọng kịch tính trước khi rời nước Ý sang phương Bắc ở Tuần 6.',
  },
  'hals-bohemienne': {
    era: 'Thời Kỳ Hoàng Kim Hà Lan · Baroque, Haarlem',
    artistBio:
      'Frans Hals (k. 1582–1666) sống gần trọn đời tại thành phố Haarlem (Hà Lan). Khác với vẻ hàn lâm nghiêm trang, ông nổi tiếng với những bức chân dung tràn đầy tiếng cười, nét cọ thần tốc *alla prima* (vẽ thẳng không phác thảo) và cuộc sống phóng khoáng nhưng túng thiếu về già.',
    historicalContext:
      'Thế kỷ XVII là Thời kỳ Hoàng kim của Cộng hòa Hà Lan — một xã hội Tin Lành thịnh vượng không còn bị chi phối bởi nhà thờ Công giáo hay hoàng gia. Hội họa chuyển hướng mạnh mẽ sang đời sống thường dân, chân dung sống động và hiện thực gần gũi.',
    bookConnection:
      'Rời nước Ý Phục Hưng (Tuần 1–5) sang Bắc Âu thế kỷ XVII: thay vì thần thoại hay tượng đài lý tưởng hóa, Frans Hals (Tuần 6) mở ra chuỗi 3 tuần hội họa Hà Lan chân thực — chuẩn bị cho chiều sâu nội tâm của Rembrandt (Tuần 7) và ánh sáng tĩnh lặng của Vermeer (Tuần 8).',
  },
  'rembrandt-self-portrait': {
    era: 'Thời Kỳ Hoàng Kim Hà Lan · Baroque, Amsterdam',
    artistBio:
      'Rembrandt van Rijn (1606–1669) là bậc thầy vĩ đại nhất về ánh sáng và tâm lý con người của Hà Lan. Từng rất giàu có và lừng danh ở tuổi 30, ông liên tiếp mất vợ con, phá sản năm 1656 nhưng chưa bao giờ ngừng vẽ — để lại gần 100 bức tự họa trung thực đến tận cuối đời.',
    historicalContext:
      'Giữa thế kỷ XVII tại Amsterdam, khi thị hiếu thượng lưu chuyển sang phong cách bóng bẩy mượt mà, Rembrandt lại đi ngược dòng: ông dùng lớp sơn dày cộm và kỹ thuật sáng–tối (*chiaroscuro*) để soi chiếu thẳng vào nỗi đau và phẩm giá con người.',
    bookConnection:
      'Tiếp nối sự tự do phóng khoáng của Frans Hals (Tuần 6), Rembrandt (Tuần 7) đưa Mona đi sâu hơn vào bên trong: từ tiếng cười hướng ra ngoài đến sự trung thực lặng lẽ khi tự soi gương nhìn thẳng vào chính mình.',
  },
  'vermeer-astronomer': {
    era: 'Thời Kỳ Hoàng Kim Hà Lan · Delft',
    artistBio:
      'Johannes Vermeer (1632–1675) sống lặng lẽ tại thành phố Delft, chỉ sáng tác khoảng 35 bức tranh suốt đời (trung bình chưa tới 2 bức mỗi năm). Sau khi mất ông bị lãng quên gần 200 năm trước khi được ca ngợi là "nhân sư xứ Delft" với thứ ánh sáng kỳ diệu.',
    historicalContext:
      'Hà Lan thế kỷ XVII là trung tâm khoa học, bản đồ học và kính hiển vi hàng đầu châu Âu (nhà khoa học Antonie van Leeuwenhoek sống cùng thành phố với Vermeer). *Nhà thiên văn học* tôn vinh tinh thần khám phá vũ trụ bằng lý trí và ánh sáng tự nhiên.',
    bookConnection:
      'Khép lại bộ ba kiệt tác Hà Lan (Hals – Rembrandt – Vermeer): từ tiếng cười (Tuần 6), nỗi tự vấn (Tuần 7), đến sự tĩnh lặng đầy trí tuệ và ánh sáng tri thức (Tuần 8) — trước khi hai ông cháu trở về với hội họa Pháp thế kỷ XVII (Tuần 9).',
  },
  'poussin-arcadie': {
    era: 'Chủ Nghĩa Cổ Điển Pháp (Classicisme) · TK XVII',
    artistBio:
      'Nicolas Poussin (1594–1665) sinh tại Pháp nhưng sống phần lớn cuộc đời ở Rome. Ông là hiện thân của hội họa trí tuệ, kỷ luật và triết học Khắc kỷ, ảnh hưởng sâu sắc đến mọi thế hệ họa sĩ Pháp từ David cho tới Cézanne.',
    historicalContext:
      'Thế kỷ XVII tại châu Âu đầy biến động chiến tranh và dịch bệnh. Giữa phong trào Baroque rực rỡ kịch tính, Poussin chọn quay về sự tiết chế, bố cục chặt chẽ và suy tư triết học cổ đại về thời gian và cái chết (*memento mori*).',
    bookConnection:
      'Sau ánh sáng đời thường Hà Lan (Tuần 6–8), Dadé giới thiệu Chủ nghĩa Cổ điển Pháp của Poussin (Tuần 9): một không gian tĩnh tại mang chiều sâu triết lý về sự hữu hạn của thời gian.',
  },
  'champaigne-ex-voto': {
    era: 'Chủ Nghĩa Cổ Điển Pháp · Trường phái Port-Royal',
    artistBio:
      'Philippe de Champaigne (1602–1674) gốc Bỉ nhưng thành danh tại Paris, là họa sĩ chân dung hàng đầu của Hồng y Richelieu. Sau khi mất vợ và hai người con, ông gắn bó sâu sắc với tu viện khắc khổ Port-Royal — nơi cô con gái duy nhất còn lại của ông tu hành.',
    historicalContext:
      'Phong trào Jansenism tại tu viện Port-Royal đề cao sự giản dị tuyệt đối, chống lại sự xa hoa của triều đình Louis XIV. Bức *Ex-Voto* được vẽ năm 1662 để tạ ơn phép màu khi con gái ông khỏi bệnh liệt hai chân sau 14 tháng.',
    bookConnection:
      'Nếu Poussin (Tuần 9) suy tư về cái chết và thời gian bằng triết học cổ đại, thì Philippe de Champaigne (Tuần 10) đáp lại bằng ánh sáng của đức tin và niềm hy vọng rằng phép màu luôn có thể xảy ra.',
  },
  'watteau-pierrot': {
    era: 'Chủ Nghĩa Rococo (Fêtes galantes) · Pháp đầu TK XVIII',
    artistBio:
      'Jean-Antoine Watteau (1684–1721) qua đời vì bệnh lao năm mới 36 tuổi. Là người mở đầu phong cách Rococo và dòng tranh *fêtes galantes* (tiệc ngoài trời tao nhã), tranh ông luôn phảng phất nỗi u sầu mong manh của một người biết thời gian mình không còn nhiều.',
    historicalContext:
      'Sau khi Vua Mặt Trời Louis XIV qua đời (1715), giới quý tộc Pháp rời cung điện Versailles trang nghiêm để tìm đến những buổi tiệc kịch nghệ, âm nhạc nhẹ nhàng và tự do hơn — nhưng phía sau niềm vui vẫn ẩn giấu sự trống trải.',
    bookConnection:
      'Bước sang thế kỷ XVIII: từ sự trang nghiêm khắc khổ của thế kỷ XVII (Tuần 10), Watteau (Tuần 11) mở ra thế giới sân khấu và những cuộc vui — đồng thời nhắc Mona nhìn thấy nỗi cô đơn ẩn sau chiếc mặt nạ.',
  },
  'canaletto-venice': {
    era: 'Trường phái Veduta (Phong cảnh đô thị) · Venice TK XVIII',
    artistBio:
      'Canaletto (Giovanni Antonio Canal, 1697–1768) xuất thân từ gia đình vẽ phông sân khấu ở Venice. Ông nổi danh khắp châu Âu nhờ những bức toàn cảnh Venice chuẩn xác đến kinh ngạc, được giới quý tộc Anh săn đón trong chuyến du hành *Grand Tour*.',
    historicalContext:
      'Thế kỷ XVIII là Thời đại Khai sáng đề cao quan sát khoa học và địa lý. Canaletto kết hợp dụng cụ quang học *camera obscura* với tài năng ánh sáng để "đóng băng" toàn bộ nhịp sống của thành phố Venice rực rỡ.',
    bookConnection:
      'Từ nỗi u sầu hướng nội của chú hề Pierrot (Tuần 11), Dadé mở toang cánh cửa ra bầu trời và vịnh biển ngập nắng của Canaletto (Tuần 12) — học cách làm thế giới dừng lại để ngắm trọn vẹn từng chi tiết.',
  },
  'gainsborough-conversation': {
    era: 'Hội Họa Chân Dung Anh · Thế kỷ XVIII',
    artistBio:
      'Thomas Gainsborough (1727–1788) là một trong những họa sĩ vĩ đại nhất nước Anh thế kỷ XVIII, đồng sáng lập Học viện Hoàng gia London. Dù kiếm sống bằng vẽ chân dung quý tộc, tình yêu lớn nhất đời ông luôn là vẽ phong cảnh thiên nhiên tự do.',
    historicalContext:
      'Giữa thế kỷ XVIII tại Anh, lý tưởng về hôn nhân dựa trên tình yêu tự nguyện và sự gắn bó với thiên nhiên bắt đầu thay thế những cuộc hôn nhân sắp đặt cứng nhắc. Bức tranh này Gainsborough vẽ chính mình và vợ mới cưới Margaret năm ông mới 19 tuổi.',
    bookConnection:
      'Sau không gian đô thị rộng lớn của Venice (Tuần 12), Gainsborough (Tuần 13) thu hẹp khung hình về một băng ghế nhỏ giữa thiên nhiên nước Anh — nơi vẻ đẹp nằm ở sự lắng nghe dịu dàng giữa hai người thương nhau.',
  },
  'gerard-eleve-interessante': {
    era: 'Hội Họa Sinh Hoạt Pháp · Cuối TK XVIII',
    artistBio:
      'Marguerite Gérard (1761–1837) là một trong những nữ họa sĩ thành công và giàu có nhất nước Pháp thời bấy giờ. Là học trò của danh họa Fragonard, bà nhanh chóng tạo dựng phong cách riêng cực kỳ tinh xảo lấy cảm hứng từ bậc thầy Hà Lan thế kỷ XVII.',
    historicalContext:
      'Trước Cách mạng Pháp 1789, phụ nữ bị hạn chế nghiêm ngặt trong Học viện Mỹ thuật. Thành công vang dội của Marguerite Gérard với những bức tranh sinh hoạt gia đình tinh tế đã mở đường cho nhiều thế hệ nữ nghệ sĩ sau này.',
    bookConnection:
      'Một điểm dừng ấm áp phản chiếu chính hai ông cháu Mona và Dadé: sự truyền trao tri thức giữa thầy và trò — ngay trước khi cơn bão Cách mạng Pháp ập đến ở Tuần 15 (Jacques-Louis David).',
  },
  'david-horaces': {
    era: 'Chủ Nghĩa Tân Cổ Điển (Néoclassicisme) · Cách mạng Pháp',
    artistBio:
      'Jacques-Louis David (1748–1825) là họa sĩ quyền lực nhất nước Pháp thời Cách mạng và Đế chế Napoleon. Ông từ bỏ hoàn toàn sự ủy mị Rococo để xây dựng nền hội họa Tân cổ điển rắn rỏi, mang tinh thần công dân và lý tưởng La Mã cổ đại.',
    historicalContext:
      'Vẽ năm 1784 — chỉ 5 năm trước Cách mạng Pháp 1789 — *Lời thề của anh em nhà Horatii* ngay lập tức trở thành tuyên ngôn đạo đức về lòng trung thành và sự hy sinh vì tổ quốc, đồng thời phơi bày bi kịch giữa bổn phận và tình thân.',
    bookConnection:
      'Đối lập hoàn toàn với không khí dịu dàng của Gainsborough và Gérard (Tuần 13–14), David (Tuần 15) mang lại cú va đập mạnh mẽ của lịch sử và lựa chọn đạo đức, dẫn thẳng sang tinh thần tự do bình đẳng của học trò ông ở Tuần 16.',
  },
  'benoist-madeleine': {
    era: 'Chủ Nghĩa Tân Cổ Điển · Hậu Cách mạng Pháp (1800)',
    artistBio:
      'Marie-Guillemine Benoist (1768–1826) là học trò xuất sắc của cả Élisabeth Vigée Le Brun và Jacques-Louis David. Sau khi chế độ quân chủ phục hồi năm 1814, vì định kiến giới đối với vợ quan chức, bà buộc phải từ bỏ sự nghiệp hội họa ở đỉnh cao tài năng.',
    historicalContext:
      'Bức tranh trưng bày năm 1800 — sáu năm sau khi Cộng hòa Pháp bãi bỏ chế độ nô lệ lần đầu tiên (1794) và chỉ hai năm trước khi Napoleon tái lập nó. Đây là một trong những bức chân dung đầu tiên tôn vinh trọn vẹn phẩm giá của một phụ nữ da màu tại Salon Paris.',
    bookConnection:
      'Là học trò của David (Tuần 15), Benoist dùng chính ngôn ngữ Tân cổ điển thanh cao ấy nhưng thay thanh kiếm chiến tranh bằng ánh nhìn bình đẳng và nhân quyền (Tuần 16).',
  },
  'goya-sheeps-head': {
    era: 'Lãng Mạn & Tiền Hiện Đại · Tây Ban Nha đầu TK XIX',
    artistBio:
      'Francisco de Goya (1746–1828) là họa sĩ cung đình Tây Ban Nha nhưng chứng kiến cơn ác mộng của chiến tranh Napoleon và bị điếc hoàn toàn từ năm 46 tuổi. Ông được xem là "bậc thầy cổ điển cuối cùng và họa sĩ hiện đại đầu tiên".',
    historicalContext:
      'Vẽ trong giai đoạn Tây Ban Nha chìm trong chiến tranh tàn khốc (1808–1812), Goya từ chối mọi vẻ đẹp êm đềm giả tạo để đối diện trần trụi với bạo lực, thân phận mong manh và bóng tối trong tâm hồn con người.',
    bookConnection:
      'Từ lý tưởng cao đẹp của Tân cổ điển (Tuần 15–16), Goya (Tuần 17) mở ra cánh cửa nhìn thẳng vào nỗi sợ và góc khuất — bước đệm tất yếu cho tâm thế Lãng mạn cô độc của Friedrich (Tuần 18).',
  },
  'friedrich-raven-tree': {
    era: 'Chủ Nghĩa Lãng Mạn Đức (Romantisme) · Đầu TK XIX',
    artistBio:
      'Caspar David Friedrich (1774–1840) trải qua nhiều mất mát gia đình từ thuở nhỏ (em trai chết đuối khi cứu ông). Ông biến thiên nhiên phương Bắc u tịch thành tấm gương phản chiếu tâm hồn và nỗi chiêm nghiệm trước vũ trụ bao la.',
    historicalContext:
      'Đầu thế kỷ XIX, Chủ nghĩa Lãng mạn trỗi dậy để phản ứng lại lý trí khô khan của thời đại công nghiệp. Khái niệm *Cái Cao Cả (The Sublime)* tôn vinh vẻ đẹp vừa rùng mình vừa choáng ngợp của thiên nhiên trước sự nhỏ bé của con người.',
    bookConnection:
      'Tiếp nối cái nhìn không né tránh bóng tối của Goya (Tuần 17), Friedrich (Tuần 18) chuyển hóa nỗi u sầu thành sự chiêm nghiệm cao cả trước thiên nhiên — chuẩn bị cho biển ánh sáng hòa tan của Turner ở tuần cuối Louvre (Tuần 19).',
  },
  'turner-landscape': {
    era: 'Chủ Nghĩa Lãng Mạn Anh · Tiền Ấn Tượng (1845)',
    artistBio:
      'J.M.W. Turner (1775–1851) được mệnh danh là "họa sĩ của ánh sáng". Càng về cuối đời, ông càng giải phóng tranh khỏi đường nét sắc cạnh, từng tự buộc mình vào cột buồm tàu giữa cơn bão tuyết chỉ để cảm nhận ánh sáng và gió biển.',
    historicalContext:
      'Giữa thế kỷ XIX, khi cuộc cách mạng công nghiệp và máy ảnh sơ khai sắp ra đời, Turner đi trước thời đại hàng chục năm bằng cách chứng minh hội họa không cần sao chép vật thể mà có thể vẽ chính *ánh sáng* và *không khí*.',
    bookConnection:
      'Khép lại 19 tuần tại Bảo tàng Louvre: Turner làm tan chảy mọi đường viền cổ điển thành ánh sáng thuần khiết — chiếc cầu nối hoàn hảo đưa Mona và Dadé băng qua sông Seine sang Bảo tàng Orsay (Tuần 20).',
  },
};
