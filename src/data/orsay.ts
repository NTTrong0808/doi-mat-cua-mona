import { Artwork, wiki } from './types';

export const ORSAY_ARTWORKS: Artwork[] = [
  {
    id: 'courbet-burial-ornans',
    week: 20,
    museumId: 'orsay',
    titleVi: 'Đám tang ở Ornans',
    titleOriginal: 'Un enterrement à Ornans',
    artist: 'Gustave Courbet',
    year: '1849 – 1850',
    medium: 'Sơn dầu trên vải · 315 × 668 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Gustave Courbet - A Burial at Ornans - Google Art Project.jpg'),
    palette: ['#8C7A63', '#8B2E2B', '#1C1B19'],
    lessonTagline: 'Những con người bình dị đời thường xứng đáng được tôn vinh như sử thi',
    dadeQuote:
      '«Trước Courbet, khổ tranh khổng lồ này chỉ dành cho vua chúa và thần thánh. Ông đã dùng nó để vẽ những người hàng xóm bình thường ở quê mình — vì mỗi cuộc đời đều vĩ đại ngang nhau.»',
    shortStory:
      'Bước sang Bảo tàng Orsay, Mona choáng ngợp trước bức tranh dài gần 7 mét. Khi ra mắt năm 1850, giới phê bình Paris nổi giận vì Courbet dám dùng khổ tranh "lịch sử" để vẽ đám tang của một người nông dân vô danh với chú chó săn và những gương mặt chân chất không chút tô hồng.',
    meaning:
      'Courbet khai sinh Chủ nghĩa Hiện thực bằng cách đặt mọi nhân vật đứng ngang hàng trên một dải ngang duy nhất — linh mục, thị trưởng, phụ nữ khóc thương, trẻ em — không ai cao hơn ai trước sự thật của đời sống.',
    lesson:
      'Giá trị của một con người không nằm ở danh vọng hay hào quang. Hãy trân trọng những khoảnh khắc bình dị và những gương mặt thân quen quanh ta — bởi chính đời sống chân thật là bản sử thi đẹp nhất.',
    memoryAnchor: 'Bức tranh dài bảy mét đặt mọi phận người bình dị ngang hàng nhau.',
    hotspots: [
      {
        x: 45,
        y: 78,
        label: 'Huyệt mộ ở tiền cảnh',
        whisper: 'Huyệt mộ cắt ngang mép dưới kéo cả người xem đứng vào vòng tròn tiễn đưa cùng dân làng.',
      },
      {
        x: 24,
        y: 48,
        label: 'Sắc đỏ giữa biển đen',
        whisper: 'Những vệt áo đỏ rực tạo nhịp điệu thị giác trang nghiêm mà đầy sức sống.',
      },
    ],
  },
  {
    id: 'fantin-latour-delacroix',
    week: 21,
    museumId: 'orsay',
    titleVi: 'Tôn vinh Delacroix',
    titleOriginal: 'Hommage à Delacroix',
    artist: 'Henri Fantin-Latour',
    year: '1864',
    medium: 'Sơn dầu trên vải · 160 × 250 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Hommage à Delacroix - Henri Fantin-Latour.jpg'),
    palette: ['#7A6855', '#C2A884', '#1E1D1B'],
    lessonTagline: 'Ta luôn đứng trên vai những người đi trước — lòng biết ơn nối dài ngọn lửa sáng tạo',
    dadeQuote:
      '«Nhìn nhóm nghệ sĩ trẻ đứng quanh bức chân dung của bậc thầy Delacroix kìa: có cả Manet và thi sĩ Baudelaire đấy! Không ai vĩ đại một mình — ta lớn lên nhờ học hỏi và tri ân những người đi trước.»',
    shortStory:
      'Một năm sau khi danh họa Lãng mạn Eugène Delacroix qua đời, Henri Fantin-Latour tập hợp mười nghệ sĩ và nhà văn tiên phong nhất Paris lúc bấy giờ (trong đó có Manet, Whistler và nhà thơ Charles Baudelaire) đứng quây quần bên chân dung người thầy quá cố.',
    meaning:
      'Không ồn ào phô trương, bức tranh toát lên sự trang trọng ấm áp của tình bằng hữu nghệ thuật. Một bó hoa nhỏ đặt ở góc dưới bên trái là tất cả lòng thành kính mà thế hệ mới dâng lên người mở đường.',
    lesson:
      'Trên hành trình trưởng thành, đừng bao giờ quên những người đã thắp lên ngọn lửa đầu tiên cho ta. Lòng biết ơn và tình bạn cùng chí hướng là điểm tựa vững chắc nhất.',
    memoryAnchor: 'Mười nghệ sĩ trẻ lặng lẽ đứng bên chân dung người thầy quá cố.',
    hotspots: [
      {
        x: 50,
        y: 28,
        label: 'Chân dung Delacroix',
        whisper: 'Người bậc thầy đã khuất vẫn hiện diện ở trung tâm, kết nối cả một thế hệ mới.',
      },
      {
        x: 60,
        y: 56,
        label: 'Manet và Baudelaire',
        whisper: 'Những gương mặt sẽ làm thay đổi cả nghệ thuật và thi ca thế kỷ XIX cùng tụ hội.',
      },
    ],
  },
  {
    id: 'bonheur-labourage',
    week: 22,
    museumId: 'orsay',
    titleVi: 'Cày ruộng vùng Nivernais',
    titleOriginal: 'Labourage nivernais',
    artist: 'Rosa Bonheur',
    year: '1849',
    medium: 'Sơn dầu trên vải · 133 × 260 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Rosa Bonheur - Labourage nivernais.jpg'),
    palette: ['#7C99B0', '#A87D52', '#4F5939'],
    lessonTagline: 'Tôn vinh vẻ đẹp kiên nhẫn của lao động và quyền tự do sống đúng bản sắc mình',
    dadeQuote:
      '«Rosa Bonheur phải xin giấy phép đặc biệt của cảnh sát Paris để được mặc quần dài đi vào các chợ gia súc vẽ bò! Bà dạy ta rằng kiên định với đam mê sẽ phá vỡ mọi định kiến.»',
    shortStory:
      'Mona thích thú khi nghe Dadé kể về Rosa Bonheur — nữ họa sĩ nổi tiếng nhất thế kỷ XIX, người cắt tóc ngắn, mặc đồ nam giới để tiện ra đồng vẽ động vật và sống hoàn toàn độc lập bằng tài năng của mình. Trong bức tranh, hai đàn bò lớn đang kéo cày lật từng luống đất nâu tươi rói dưới nắng thu trong vắt.',
    meaning:
      'Đất nâu chiếm trọn nửa dưới bức tranh với kết cấu dày dặn như mùi bùn đất thật sự, còn nửa trên là bầu trời xanh bao la. Tác phẩm là khúc tráng ca về nhịp điệu bền bỉ của thiên nhiên và người nông dân.',
    lesson:
      'Không có công việc chân chính nào là tầm thường, và không có định kiến nào cản nổi một trái tim bền bỉ. Hãy sống đúng với con người mình và trân trọng từng bước đi cần mẫn mỗi ngày.',
    memoryAnchor: 'Đàn bò kiên nhẫn lật những luống đất nâu dưới bầu trời thu xanh ngắt.',
    hotspots: [
      {
        x: 42,
        y: 58,
        label: 'Sức mạnh của đàn bò',
        whisper: 'Rosa Bonheur nghiên cứu giải phẫu động vật tỉ mỉ để mỗi cơ bắp đều tràn đầy sức sống.',
      },
      {
        x: 68,
        y: 82,
        label: 'Luống đất mới lật',
        whisper: 'Màu đất nâu ẩm ướt tượng trưng cho sự chuẩn bị âm thầm trước mỗi mùa gặt mới.',
      },
    ],
  },
  {
    id: 'manet-dejeuner',
    week: 23,
    museumId: 'orsay',
    titleVi: 'Bữa trưa trên cỏ',
    titleOriginal: "Le Déjeuner sur l'herbe",
    artist: 'Édouard Manet',
    year: '1863',
    medium: 'Sơn dầu trên vải · 208 × 264 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Edouard Manet - Luncheon on the Grass - Google Art Project.jpg'),
    palette: ['#5D7052', '#C9B393', '#232824'],
    lessonTagline: 'Dám phá vỡ khuôn mẫu cũ kỹ để mở ra một cách nhìn hoàn toàn mới',
    dadeQuote:
      '«Khi mọi người cười nhạo một ý tưởng khác biệt, chưa chắc nó sai — có khi nó chỉ đang đi trước thời đại một bước mà thôi.»',
    shortStory:
      'Năm 1863, bức tranh này bị Viện Hàn lâm Paris từ chối thẳng thừng và gây ra vụ bê bối lớn nhất thế kỷ XIX tại "Triển lãm của những kẻ bị loại" (*Salon des Refusés*). Người ta sốc vì người phụ nữ trong tranh dám nhìn thẳng ra ngoài, đối diện sòng phẳng với ánh mắt của người xem.',
    meaning:
      'Manet cố ý từ bỏ cách đánh bóng mềm mại truyền thống, dùng những mảng sáng phẳng mạnh mẽ. Bức tranh đã mở toang cánh cửa cho hội họa hiện đại: tranh không phải bản sao của thực tại, mà là thế giới tự do trên mặt vải.',
    lesson:
      'Đừng sợ trở nên khác biệt hay bị hiểu lầm khi ta làm điều chân thật. Mọi bước ngoặt vĩ đại đều bắt đầu từ một người dám nhìn thế giới theo cách chưa ai từng dám thử.',
    memoryAnchor: 'Ánh nhìn thẳng thắn phá vỡ mọi quy tắc khuôn mẫu của thế kỷ XIX.',
    hotspots: [
      {
        x: 34,
        y: 52,
        label: 'Ánh nhìn trực diện',
        whisper: 'Nàng nhìn thẳng vào người xem — tuyên ngôn về sự tự chủ và tinh thần hiện đại.',
      },
      {
        x: 16,
        y: 78,
        label: 'Tĩnh vật bên góc trái',
        whisper: 'Giỏ trái cây, bánh mì và chiếc váy xanh tạo thành bức tĩnh vật tuyệt đẹp trong lòng tác phẩm.',
      },
    ],
  },
  {
    id: 'cameron-duckworth',
    week: 24,
    museumId: 'orsay',
    titleVi: 'Chân dung bà Herbert Duckworth',
    titleOriginal: 'Mrs. Herbert Duckworth (Julia Jackson)',
    artist: 'Julia Margaret Cameron',
    year: '1867',
    medium: 'Ảnh in albumen · Nhiếp ảnh nghệ thuật',
    aspectRatio: 'portrait',
    imageUrl: wiki('Julia Margaret Cameron - Julia Jackson - Google Art Project.jpg'),
    palette: ['#B39D84', '#5C4B3B', '#1C1612'],
    lessonTagline: 'Sự mờ nhòe có chủ ý đôi khi chạm tới linh hồn sâu sắc hơn sự sắc nét hoàn hảo',
    dadeQuote:
      '«Bà Cameron chỉ bắt đầu chụp ảnh năm 48 tuổi khi được con gái tặng chiếc máy ảnh đầu tiên! Bà cố tình lấy nét hơi mềm để chụp *tâm hồn* chứ không chỉ chụp khuôn mặt.»',
    shortStory:
      'Lần đầu tiên hai ông cháu dừng lại trước một bức ảnh nhiếp ảnh cổ màu nâu sepia. Julia Margaret Cameron — người mở đường cho nhiếp ảnh nghệ thuật thế giới — đã chụp cháu gái mình là Julia Jackson (sau này là mẹ của nữ văn sĩ Virginia Woolf) trong ánh sáng dịu mờ như giấc mơ.',
    meaning:
      'Giới nhiếp ảnh thời đó chê ảnh của Cameron "bị mờ và chưa chuẩn kỹ thuật", nhưng chính sự mềm mại ngoài tiêu cự ấy lại tạo nên chiều sâu tâm lý và chất thơ vượt thời gian.',
    lesson:
      'Không bao giờ là quá muộn để bắt đầu một đam mê mới — và cũng đừng sợ khi mọi thứ không sắc nét hoàn hảo. Chính trong vùng sáng mờ dịu dàng, tâm hồn con người mới hiện lên rõ nhất.',
    memoryAnchor: 'Bức ảnh nâu sepia hơi mờ dịu, bắt trọn ánh sáng từ sâu trong tâm hồn.',
    hotspots: [
      {
        x: 50,
        y: 42,
        label: 'Độ mờ giàu chất thơ',
        whisper: 'Lấy nét mềm tạo cảm giác như nhân vật đang bước ra từ ký ức ấm áp.',
      },
      {
        x: 52,
        y: 24,
        label: 'Khởi đầu ở tuổi 48',
        whisper: 'Cameron chứng minh sáng tạo không có tuổi tác hay giới hạn.',
      },
    ],
  },
  {
    id: 'morisot-berceau',
    week: 25,
    museumId: 'orsay',
    titleVi: 'Chiếc nôi',
    titleOriginal: 'Le Berceau',
    artist: 'Berthe Morisot',
    year: '1872',
    medium: 'Sơn dầu trên vải · 56 × 46 cm',
    aspectRatio: 'portrait',
    imageUrl: wiki('Berthe Morisot - The Cradle - Google Art Project.jpg'),
    palette: ['#D9CFC2', '#7E8E9E', '#3A3A40'],
    lessonTagline: 'Tình yêu thương lặng lẽ nhất nằm ở ánh nhìn chăm chú và sự chở che dịu dàng',
    dadeQuote:
      '«Nhìn cách người mẹ đặt tay lên cằm giống hệt tư thế ngủ của em bé kìa! Tình thương không cần lời nói lớn lao — chỉ cần ở đó, lặng lẽ dõi theo.»',
    shortStory:
      'Trong triển lãm Ấn tượng đầu tiên năm 1874, Berthe Morisot là nữ họa sĩ duy nhất sánh vai cùng Monet, Renoir và Degas. Bà vẽ chính chị gái mình là Edma đang ngồi bên chiếc nôi phủ màn voan trắng, nghiêng đầu ngắm cô con gái nhỏ Blanche đang ngủ say.',
    meaning:
      'Tấm màn voan mỏng như mây ngăn cách nhẹ nhàng hai thế giới, nhưng đường cong cánh tay của người mẹ và em bé lại lặp lại hệt nhau — tạo nên sợi dây liên kết vô hình đầy yêu thương.',
    lesson:
      'Những khoảnh khắc êm đềm nhất trong gia đình thường trôi qua rất lặng lẽ. Hãy học cách dừng lại, nâng niu sự bình yên nhỏ bé bên những người thân yêu.',
    memoryAnchor: 'Người mẹ nghiêng đầu sau tấm màn voan trắng, dõi theo giấc ngủ bình yên.',
    hotspots: [
      {
        x: 58,
        y: 38,
        label: 'Ánh nhìn dịu dàng',
        whisper: 'Toàn bộ thế giới của người mẹ thu gọn vào dáng ngủ bé bỏng trước mắt.',
      },
      {
        x: 34,
        y: 66,
        label: 'Tấm màn voan trong suốt',
        whisper: 'Những nét cọ trắng và xám xanh mỏng tang tạo cảm giác nhẹ bẫng như hơi thở.',
      },
    ],
  },
  {
    id: 'degas-etoile',
    week: 26,
    museumId: 'orsay',
    titleVi: 'Ngôi sao sân khấu',
    titleOriginal: "L'Étoile (Danseuse sur la scène)",
    artist: 'Edgar Degas',
    year: 'k. 1876 – 1877',
    medium: 'Phấn màu trên giấy in đơn bản · 58 × 42 cm',
    aspectRatio: 'portrait',
    imageUrl: wiki("Edgar Degas - Ballet (L'Étoile).jpg"),
    palette: ['#D9C5A0', '#96A58A', '#3D3734'],
    lessonTagline: 'Đằng sau vẻ đẹp bay bổng luôn là sự khổ luyện và ánh đèn thầm lặng',
    dadeQuote:
      '«Ai cũng ngưỡng mộ khoảnh khắc vũ công bay lên dưới ánh đèn sân khấu, nhưng Degas dạy ta nhìn cả những góc tối sau cánh gà — nơi phép màu thực sự được rèn luyện.»',
    shortStory:
      'Mona mê mẩn xoay người theo dáng điệu của nữ vũ công đang thực hiện động tác *arabesque* rực rỡ như một đóa hoa nở bung giữa sàn gỗ. Dadé khẽ chỉ vào góc tối bên trái bức tranh: ở đó có bóng dáng một người đàn ông mặc đồ đen đứng khuất sau cánh gà.',
    meaning:
      'Degas chọn góc nhìn từ trên cao nhìn xuống, khiến nữ diễn viên như đang lơ lửng không trọng lượng. Chính Degas cũng bị suy giảm thị lực nặng về cuối đời — và đôi mắt mờ dần ấy giúp ông nắm bắt chuyển động bằng cảm giác.',
    lesson:
      'Mọi khoảnh khắc tỏa sáng đều được đánh đổi bằng vô vàn giờ tập luyện âm thầm. Và ngay cả khi đôi mắt không còn tinh tường như trước, trái tim vẫn cảm nhận trọn vẹn nhịp điệu của cái đẹp.',
    memoryAnchor: 'Vũ công xoay mình dưới ánh đèn rực rỡ trong làn phấn màu mỏng như sương.',
    hotspots: [
      {
        x: 56,
        y: 45,
        label: 'Khoảnh khắc không trọng lượng',
        whisper: 'Chiếc váy tutu xòe rộng như cánh bướm đón trọn ánh sáng sân khấu.',
      },
      {
        x: 20,
        y: 55,
        label: 'Bóng tối sau cánh gà',
        whisper: 'Degas đặt hiện thực lặng lẽ ngay cạnh ánh hào quang của sân khấu cuộc đời.',
      },
    ],
  },
  {
    id: 'caillebotte-raboteurs',
    week: 27,
    museumId: 'orsay',
    titleVi: 'Những người thợ bào sàn gỗ',
    titleOriginal: 'Les Raboteurs de parquet',
    artist: 'Gustave Caillebotte',
    year: '1875',
    medium: 'Sơn dầu trên vải · 102 × 146 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Gustave Caillebotte - The Floor Planers - Google Art Project.jpg'),
    palette: ['#B38B62', '#D9CFC4', '#3B2D22'],
    lessonTagline: 'Mồ hôi lao động dưới ánh nắng sớm mang vẻ đẹp uyển chuyển như một vũ điệu',
    dadeQuote:
      '«Người ta từng chê đề tài thợ bào sàn là "thô tục", nhưng hãy nhìn ánh nắng tràn qua cửa sổ xuống những dải gỗ xoăn kia xem — Caillebotte biến lao động chân tay thành bản giao hưởng ánh sáng.»',
    shortStory:
      'Trong căn hộ mới cải tạo ở Paris, ba người thợ cởi trần đang quỳ xuống đẩy chiếc bào gỗ đều nhịp, tạo ra những dải phoi bào xoăn tít. Ánh nắng ban mai từ khung cửa sổ lớn đổ xuống sàn gỗ bóng loáng và tấm lưng đẫm mồ hôi của họ.',
    meaning:
      'Caillebotte dùng góc nhìn nghiêng táo bạo như ống kính máy ảnh hiện đại. Mọi đường gỗ song song dẫn mắt về phía nguồn sáng, tôn vinh phẩm giá và sức mạnh hình thể của người lao động thành thị.',
    lesson:
      'Vẻ đẹp hiện hữu ở mọi nơi có sự tận tụy. Khi ta làm việc bằng cả tâm huyết, ngay cả những việc tưởng chừng vất vả, lặp đi lặp lại nhất cũng tỏa sáng một vẻ đẹp đáng tự hào.',
    memoryAnchor: 'Ánh nắng ban mai tràn qua khung cửa rọi lên nhịp điệu đều đặn của những người thợ.',
    hotspots: [
      {
        x: 50,
        y: 16,
        label: 'Cửa sổ ánh sáng Paris',
        whisper: 'Nguồn sáng ngược chiều làm nổi bật đường nét mạnh mẽ và bóng đổ dài trên sàn.',
      },
      {
        x: 42,
        y: 72,
        label: 'Dải phoi gỗ xoăn',
        whisper: 'Từng vòng gỗ mỏng rơi trên sàn như những nốt nhạc của sự cần mẫn.',
      },
    ],
  },
  {
    id: 'monet-saint-lazare',
    week: 28,
    museumId: 'orsay',
    titleVi: 'Nhà ga Saint-Lazare',
    titleOriginal: 'La Gare Saint-Lazare',
    artist: 'Claude Monet',
    year: '1877',
    medium: 'Sơn dầu trên vải · 75 × 104 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('La Gare Saint-Lazare - Claude Monet.jpg'),
    palette: ['#7B9BB8', '#C9B9A6', '#2E343B'],
    lessonTagline: 'Ánh sáng đổi thay từng khoảnh khắc — hãy trân trọng cái đẹp thoáng qua',
    dadeQuote:
      '«Đừng chờ đến một cảnh đẹp hoàn hảo mới dừng lại ngắm nhìn. Ngay giữa khói bụi nhà ga và tiếng còi tàu ồn ã, ánh sáng vẫn có thể biến mọi thứ thành thơ.»',
    shortStory:
      'Monet từng thuyết phục trưởng ga Saint-Lazare cho tàu dừng lại, đốt thêm than để hơi nước bốc lên cuồn cuộn dưới mái vòm sắt kính, chỉ để ông kịp vẽ ánh nắng xuyên qua làn khói trước khi nó tan biến. Về già, Monet bị đục thủy tinh thể gần như mù lòa nhưng vẫn vẽ ánh sáng bằng ký ức màu sắc.',
    meaning:
      'Khác với vẻ tĩnh tại của tranh cổ điển, *Nhà ga Saint-Lazare* rung lên bởi hơi nước xanh lam, hồng phớt và vàng ấm. Monet vẽ *không khí*, *ánh sáng* và *thời gian đang trôi qua từng giây*.',
    lesson:
      'Vẻ đẹp không chỉ trú ngụ ở những nơi xa xôi yên bình, mà ẩn ngay trong nhịp sống hối hả mỗi ngày. Hãy học cách nhìn thấy ánh sáng xuyên qua làn khói — vì mọi khoảnh khắc đều chỉ đến một lần.',
    memoryAnchor: 'Ánh nắng xanh lam và vàng ấm xuyên qua làn hơi nước tan nhanh dưới mái vòm.',
    hotspots: [
      {
        x: 52,
        y: 28,
        label: 'Mái vòm sắt và ánh sáng',
        whisper: 'Khung sắt thời đại công nghiệp trở thành khung cửa đón ánh sáng bầu trời Paris.',
      },
      {
        x: 45,
        y: 62,
        label: 'Làn khói biết đổi màu',
        whisper: 'Khói không hề màu xám — Monet vẽ nó bằng sắc xanh da trời, tím nhạt, kem và ánh nắng!',
      },
    ],
  },
  {
    id: 'renoir-moulin-galette',
    week: 29,
    museumId: 'orsay',
    titleVi: 'Vũ hội ở Moulin de la Galette',
    titleOriginal: 'Bal du moulin de la Galette',
    artist: 'Pierre-Auguste Renoir',
    year: '1876',
    medium: 'Sơn dầu trên vải · 131 × 175 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Pierre-Auguste Renoir, Le Moulin de la Galette.jpg'),
    palette: ['#6E84A6', '#D9A76A', '#3B4252'],
    lessonTagline: 'Nuôi dưỡng niềm vui sống hồn nhiên và chia sẻ ánh nắng cùng mọi người',
    dadeQuote:
      '«Renoir nói trên đời đã có quá nhiều chuyện buồn rồi, tại sao lại không vẽ niềm vui? Hãy để những đốm nắng lấp lánh qua kẽ lá trên đồi Montmartre sưởi ấm lòng cháu.»',
    shortStory:
      'Mona gần như nghe thấy tiếng cười nói, tiếng ly chạm nhau và điệu nhạc khiêu vũ phát ra từ bức tranh. Vào mỗi chiều Chủ nhật trên đồi Montmartre, thanh niên Paris tụ họp nhảy múa dưới tán cây keo, nơi ánh nắng chiều rọi xuống thành hàng trăm đốm sáng lung linh trên vai áo và gương mặt rạng rỡ.',
    meaning:
      'Renoir không dùng màu đen thuần túy cho bóng râm — mọi bóng đổ đều ánh lên sắc xanh lam và tím dịu. Bức tranh là khúc ca bất tử về tuổi trẻ, tình bạn và niềm vui được sống.',
    lesson:
      'Hạnh phúc không phải sự ích kỷ; lan tỏa niềm vui và ánh nắng ấm áp đến những người xung quanh chính là cách ta chống chọi tốt nhất với những ngày giông bão.',
    memoryAnchor: 'Những đốm nắng chiều lấp lánh qua tán cây trên vũ điệu rộn ràng ở Montmartre.',
    hotspots: [
      {
        x: 54,
        y: 48,
        label: 'Đốm nắng qua kẽ lá',
        whisper: 'Ánh sáng nhảy múa trên từng bộ váy áo khiến cả khung cảnh như đang rung động theo điệu nhạc.',
      },
      {
        x: 78,
        y: 66,
        label: 'Bàn trò chuyện bạn bè',
        whisper: 'Renoir mời chính những người bạn thân của mình làm mẫu cho buổi chiều đáng nhớ này.',
      },
    ],
  },
  {
    id: 'seurat-cirque',
    week: 30,
    museumId: 'orsay',
    titleVi: 'Rạp xiếc',
    titleOriginal: 'Le Cirque',
    artist: 'Georges Seurat',
    year: '1891',
    medium: 'Sơn dầu trên vải · Điểm họa (Pointillisme)',
    aspectRatio: 'portrait',
    imageUrl: wiki('Georges Seurat - The Circus - Google Art Project.jpg'),
    palette: ['#D9A648', '#C95B42', '#4D7298'],
    lessonTagline: 'Những điều lớn lao kỳ diệu được kết nên từ hàng ngàn chấm nhỏ kiên nhẫn',
    dadeQuote:
      '«Lại gần mà xem, Mona à: cả bức tranh này chỉ là hàng vạn chấm màu li ti đặt cạnh nhau, để chính đôi mắt cháu tự pha trộn chúng! Kiên nhẫn từng bước nhỏ sẽ tạo nên phép màu.»',
    shortStory:
      'Đây là tác phẩm cuối cùng và còn dang dở của thiên tài đoản mệnh Georges Seurat trước khi ông qua đời ở tuổi 31. Ông không pha màu trên bảng vẽ mà chấm từng điểm màu nguyên chất đỏ, vàng, xanh lam cạnh nhau (*Pointillisme*) để võng mạc người xem tự hòa quyện thành ánh sáng rực rỡ.',
    meaning:
      'Mọi đường nét hướng lên trên — từ chiếc mũ chú hề, đuôi ngựa đến người nhào lộn — đều được Seurat tính toán khoa học để gợi cảm giác phấn khích, vui tươi của đêm diễn xiếc.',
    lesson:
      'Khi đứng quá gần một vấn đề, ta chỉ thấy những chấm rời rạc lộn xộn. Hãy bước lùi lại một chút và tin vào sự kiên nhẫn: từng nỗ lực nhỏ bé mỗi ngày sẽ ghép thành bức tranh rực rỡ.',
    memoryAnchor: 'Hàng vạn chấm màu nguyên chất tự hòa quyện thành ánh sáng rạp xiếc.',
    hotspots: [
      {
        x: 56,
        y: 44,
        label: 'Đường cong hướng lên',
        whisper: 'Nữ kỵ sĩ và chú ngựa trắng tạo nên vòng cung chuyển động đầy hân hoan.',
      },
      {
        x: 24,
        y: 78,
        label: 'Kỹ thuật điểm họa',
        whisper: 'Mỗi chấm màu nhỏ đứng riêng lẻ nhưng khi ghép lại sẽ phát sáng rực rỡ hơn pha trộn thường.',
      },
    ],
  },
  {
    id: 'vangogh-church-auvers',
    week: 31,
    museumId: 'orsay',
    titleVi: 'Nhà thờ ở Auvers-sur-Oise',
    titleOriginal: "L'Église d'Auvers-sur-Oise",
    artist: 'Vincent van Gogh',
    year: '1890',
    medium: 'Sơn dầu trên vải · 94 × 74 cm',
    aspectRatio: 'portrait',
    imageUrl: wiki(
      'Vincent van Gogh - The Church in Auvers-sur-Oise, View from the Chevet - Google Art Project.jpg'
    ),
    palette: ['#24448A', '#C98A4B', '#5E7C4E'],
    lessonTagline: 'Biến nỗi cô đơn và giông bão nội tâm thành những vệt màu rực cháy',
    dadeQuote:
      '«Bức tường đá tưởng chừng bất động nhưng dưới nét cọ của Vincent, nó đang thở, đang rung lên theo nhịp tim ông. Cảm xúc mãnh liệt không phải điều đáng xấu hổ — nó là ngọn lửa.»',
    shortStory:
      'Được vẽ chỉ vài tuần trước khi Van Gogh qua đời ở tuổi 37, ngôi nhà thờ nhỏ ở làng Auvers hiện lên như đang chao đảo dưới bầu trời xanh coban sâu thẳm. Con đường phía trước tách làm hai ngã rẽ ôm lấy nhà thờ.',
    meaning:
      'Ngôi nhà thờ không có cửa mở ra phía người xem — mọi đường nét đều uốn lượn như ngọn lửa xanh và cam. Van Gogh không vẽ ngôi nhà thờ như mắt thường thấy, mà vẽ cách trái tim ông *cảm thấy* nó.',
    lesson:
      'Những cơn bão trong lòng, nếu được lắng nghe và biểu đạt thành thật, có thể hóa thành sức mạnh sáng tạo phi thường. Đừng bao giờ dập tắt ngọn lửa cảm xúc bên trong mình.',
    memoryAnchor: 'Bầu trời xanh coban rực cháy ôm lấy ngôi nhà thờ đang rung động.',
    hotspots: [
      {
        x: 50,
        y: 18,
        label: 'Bầu trời xanh coban',
        whisper: 'Những nét cọ dày quấn lấy nhau như sóng biển mang trọn nỗi khắc khoải của Vincent.',
      },
      {
        x: 50,
        y: 82,
        label: 'Ngã ba con đường',
        whisper: 'Con đường tách làm hai nhánh ôm lấy ngôi nhà thờ, gợi những ngã rẽ của cuộc đời.',
      },
    ],
  },
  {
    id: 'gauguin-tahiti',
    week: 32,
    museumId: 'orsay',
    titleVi: 'Phụ nữ Tahiti trên bãi biển',
    titleOriginal: 'Femmes de Tahiti (Sur la plage)',
    artist: 'Paul Gauguin',
    year: '1891',
    medium: 'Sơn dầu trên vải · 69 × 91 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki('Paul Gauguin 056.jpg'),
    palette: ['#D99B52', '#C9524B', '#3E6E78'],
    lessonTagline: 'Lắng nghe tiếng gọi của sự bình yên nguyên sơ vượt khỏi nhịp sống vội vã',
    dadeQuote:
      '«Gauguin rời bỏ công việc chứng khoán ở Paris để đi tới tận đảo Tahiti xa xôi tìm màu sắc thuần khiết. Bức tranh này nhắc ta thỉnh thoảng hãy dừng lại, ngồi xuống bãi cát và chỉ thở thôi.»',
    shortStory:
      'Giữa những mảng màu phẳng rực rỡ vàng cát, hồng san hô và xanh biển, hai người phụ nữ Tahiti ngồi lặng lẽ bên nhau trên bãi biển. Họ không nói chuyện, không vội vàng — chỉ tồn tại hòa nhịp cùng mặt biển êm ả phía sau.',
    meaning:
      'Gauguin từ bỏ luật phối cảnh cổ điển để tôn vinh sức mạnh cảm xúc của màu sắc nguyên bản. Sự tĩnh lặng đầy uy nghiêm của hai nhân vật tạo nên một ốc đảo yên bình giữa thế giới hiện đại ồn ào.',
    lesson:
      'Ta không cần phải đi tới tận vùng biển xa xôi mới tìm thấy sự tĩnh tại. Chỉ cần dám tạm rời khỏi cuộc đua gấp gáp bên ngoài, ta sẽ chạm lại vào khoảng lặng nguyên sơ bên trong mình.',
    memoryAnchor: 'Hai dáng người tĩnh lặng bên sắc cát vàng và sóng biển rực rỡ Tahiti.',
    hotspots: [
      {
        x: 34,
        y: 54,
        label: 'Mảng màu phẳng thuần khiết',
        whisper: 'Gauguin dùng màu sắc theo cảm xúc chứ không gò ép theo tự nhiên, mở đường cho hội họa thế kỷ XX.',
      },
      {
        x: 72,
        y: 52,
        label: 'Sự im lặng đồng hành',
        whisper: 'Ở bên nhau mà không cần phải nói lời nào vẫn thấy bình yên trọn vẹn.',
      },
    ],
  },
  {
    id: 'cezanne-sainte-victoire',
    week: 33,
    museumId: 'orsay',
    titleVi: 'Ngọn núi Sainte-Victoire',
    titleOriginal: 'La Montagne Sainte-Victoire',
    artist: 'Paul Cézanne',
    year: 'k. 1890',
    medium: 'Sơn dầu trên vải · Hậu Ấn tượng',
    aspectRatio: 'landscape',
    imageUrl: wiki('Paul Cézanne - Montagne Saint-victoire - Google Art Project.jpg'),
    palette: ['#7B9BB8', '#6B8554', '#C99B6B'],
    lessonTagline: 'Kiên trì nhìn đi nhìn lại một điều quen thuộc sẽ mở ra chiều sâu bất tận',
    dadeQuote:
      '«Cézanne đã vẽ ngọn núi quê nhà này hơn tám mươi lần! Mỗi lần nhìn lại, ông lại khám phá ra một cấu trúc ánh sáng mới — vì thế giới chỉ nhàm chán với đôi mắt lười biếng.»',
    shortStory:
      'Mona ngạc nhiên khi biết Cézanne dành hàng chục năm chỉ để vẽ đi vẽ lại một ngọn núi đá vôi duy nhất ở Provence. Nhưng càng nhìn kỹ, ngọn núi không hề giống hệt nhau: từng mảng màu vuông vức xanh lam, xanh lục và vàng đất đan cài như những viên gạch xây nên không gian.',
    meaning:
      'Cézanne từng nói ông muốn "biến chủ nghĩa Ấn tượng thành thứ gì đó vững chãi và bền bỉ như nghệ thuật trong bảo tàng". Cách ông chia nhỏ thiên nhiên thành các mảng hình học đã khai sinh Chủ nghĩa Lập thể của Picasso sau này.',
    lesson:
      'Không cần lúc nào cũng đi tìm điều mới lạ xa xôi. Khi ta đủ kiên nhẫn và sâu sắc, ngay cả những điều thân thuộc nhất xung quanh cũng ẩn chứa vẻ đẹp vĩnh cửu chờ ta khám phá.',
    memoryAnchor: 'Ngọn núi đá vôi vững chãi được dệt từ những mảng màu xanh lục, lam và đất.',
    hotspots: [
      {
        x: 56,
        y: 34,
        label: 'Đỉnh núi kiến trúc',
        whisper: 'Núi và trời hòa sắc xanh lam tạo nên cảm giác bền vững vượt thời gian.',
      },
      {
        x: 34,
        y: 66,
        label: 'Những mảng cọ hình học',
        whisper: 'Từng nét cọ vuông ngắn đặt cạnh nhau chính là hạt mầm của toàn bộ hội họa hiện đại.',
      },
    ],
  },
  {
    id: 'claudel-age-mur',
    week: 34,
    museumId: 'orsay',
    titleVi: 'Tuổi trưởng thành',
    titleOriginal: "L'Âge mûr",
    artist: 'Camille Claudel',
    year: 'k. 1899 – 1902',
    medium: 'Điêu khắc đồng · 114 × 163 × 72 cm',
    aspectRatio: 'landscape',
    imageUrl: wiki("L'Âge Mûr.jpg"),
    palette: ['#7A6348', '#4A3C2E', '#1E1A16'],
    lessonTagline: 'Học cách đối diện sự chia ly và giữ vững phẩm giá của trái tim',
    dadeQuote:
      '«Khoảng trống giữa những đầu ngón tay sắp rời nhau kia mới là phần đau đớn nhất — nhưng chính khoảnh khắc dám buông tay lại là lúc ta thật sự trưởng thành.»',
    shortStory:
      'Ba nhân vật bằng đồng sẫm như đang bị cơn gió vô hình cuốn đi: người đàn ông do dự bị hình bóng Tuổi Già kéo về phía trước, bỏ lại phía sau cô gái trẻ quỳ gối vươn đôi tay tuyệt vọng. Dadé kể về cuộc đời bi tráng của nữ điêu khắc gia thiên tài Camille Claudel và mối tình tan vỡ với Auguste Rodin.',
    meaning:
      'Toàn bộ sức nặng cảm xúc dồn vào *khoảng không nhỏ bé* giữa bàn tay người đàn ông và bàn tay người phụ nữ trẻ vừa rời nhau. Camille Claudel đã biến khối đồng lạnh lẽo thành bản giao hưởng của thời gian và nỗi mất mát.',
    lesson:
      'Trưởng thành luôn đi kèm những cuộc chia ly — với một người, một giai đoạn tuổi thơ, hay một điều ta từng ngỡ sẽ còn mãi. Đau đớn là thật, nhưng ta vẫn có thể bước tiếp với trái tim sâu sắc và kiêu hãnh hơn.',
    memoryAnchor: 'Khoảng không giữa hai bàn tay vừa rời nhau trên khối đồng lặng lẽ.',
    hotspots: [
      {
        x: 42,
        y: 52,
        label: 'Khoảng trống chia ly',
        whisper: 'Chỉ vài centimet không khí giữa hai bàn tay nhưng chứa đựng cả một trời tiếc nuối.',
      },
      {
        x: 24,
        y: 68,
        label: 'Dáng quỳ kiêu hãnh',
        whisper: 'Cô gái trẻ là hình bóng của chính Camille Claudel — mong manh nhưng mãnh liệt.',
      },
    ],
  },
  {
    id: 'klimt-rosiers',
    week: 35,
    museumId: 'orsay',
    titleVi: 'Khóm hồng dưới tán cây',
    titleOriginal: 'Rosiers sous les arbres',
    artist: 'Gustav Klimt',
    year: '1905',
    medium: 'Sơn dầu trên vải · 110 × 110 cm',
    aspectRatio: 'square',
    imageUrl: wiki('Gustav Klimt - Rosebushes under the Trees - Google Art Project.jpg'),
    palette: ['#5D824E', '#D98E8A', '#C9B35C'],
    lessonTagline: 'Giữ gìn khu vườn ký ức rực rỡ sắc hoa để sưởi ấm lòng mình qua mọi biến cố',
    dadeQuote:
      '«Trước khi tạm biệt Bảo tàng Orsay để sang Pompidou, hãy khắc vào mắt khu vườn mùa hè rực rỡ này của Klimt — một tấm thảm hoa hồng không bao giờ tàn phai.»',
    shortStory:
      'Tuần thứ 35 khép lại hành trình ở Bảo tàng Orsay bằng bức tranh vuông tràn ngập sắc xanh mát mắt và hàng trăm đóa hồng phớt của danh họa Áo Gustav Klimt. Ông vẽ khu vườn mùa hè bên hồ Attersee — nơi ông tìm thấy sự bình yên tuyệt đối mỗi khi rời xa thành Vienna ồn ã.',
    meaning:
      'Klimt lấp đầy toàn bộ mặt tranh hình vuông bằng lá cây, bóng râm và hoa hồng, không chừa một khoảng bầu trời nào — khiến người xem như đang đứng lọt thỏm giữa khu vườn thơm ngát đang đung đưa trong gió.',
    lesson:
      'Mỗi người đều cần xây cho mình một "khu vườn nội tâm" đầy hoa lá và ký ức đẹp. Dù thế giới ngoài kia có đổi thay ra sao, ta luôn có nơi chốn dịu dàng ấy để trở về nghỉ ngơi.',
    memoryAnchor: 'Tấm thảm vuông ngập tràn sắc xanh lá và hoa hồng mùa hè không bao giờ tàn.',
    hotspots: [
      {
        x: 50,
        y: 66,
        label: 'Khóm hồng rực rỡ',
        whisper: 'Những chấm hồng, kem và vàng đan xen như bản khảm đá quý giữa nền lá xanh.',
      },
      {
        x: 50,
        y: 26,
        label: 'Tán cây bao bọc',
        whisper: 'Bố cục vuông vức tràn khung tạo cảm giác được thiên nhiên ôm ấp trọn vẹn.',
      },
    ],
  },
];
