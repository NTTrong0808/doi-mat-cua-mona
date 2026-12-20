import { Artwork, wiki } from './types';

export const LOUVRE_ARTWORKS: Artwork[] = [
  {
    id: 'botticelli-venus',
    week: 1,
    museumId: 'louvre',
    titleVi: 'Thần Vệ Nữ và Ba Nữ Thần Sắc Đẹp dâng quà cho thiếu nữ',
    titleOriginal: 'Vénus et les trois Grâces offrant des présents à une jeune fille',
    artist: 'Sandro Botticelli',
    year: 'k. 1483 – 1485',
    medium: 'Bích họa chuyển lên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki(
      'Vénus et les trois Grâces offrant des présents à une jeune fille - Sandro Botticelli - Musée du Louvre Peintures RF 321.jpg'
    ),
    palette: ['#C8A26A', '#8C5E48', '#4A5D52'],
    lessonTagline: 'Học cách mở rộng đôi tay để đón nhận món quà của cuộc đời',
    dadeQuote:
      '«Đừng khép lòng lại trước nỗi sợ, Mona à. Cũng như cô gái trong bức bích họa này, hãy chìa vạt áo ra để đón lấy từng bông hoa mà cuộc sống trao tặng.»',
    shortStory:
      'Chiều thứ Tư đầu tiên sau cơn mù tạm thời kéo dài 63 phút, thay vì đưa Mona đến phòng khám tâm lý, ông ngoại Henry (Dadé) bí mật dẫn cô bé 10 tuổi vào Louvre. Giữa hàng vạn tác phẩm, ông chỉ dừng lại đúng một bức bích họa đã phai màu theo năm tháng của Botticelli — nơi cô gái Giovanna đang nhẹ nhàng giơ vạt áo đón những đóa hoa từ thần Vệ Nữ.',
    meaning:
      'Dù thời gian đã làm bong tróc nhiều mảng tường bích họa, phần đẹp nhất của bức tranh không nằm ở sự hoàn hảo mà ở cử chỉ trao và nhận đầy tin cậy. Ba nữ thần tượng trưng cho Vẻ đẹp, Duyên dáng và Hân hoan.',
    lesson:
      'Cuộc đời không bao giờ hoàn hảo không tì vết, nhưng luôn có những món quà nhỏ bé đang chờ ta đón lấy. Biết cách đón nhận bằng lòng biết ơn là bước đầu tiên để không bị nỗi lo âu đánh gục.',
    memoryAnchor: 'Giơ vạt áo đón những bông hoa dịu dàng giữa bức tường phai màu.',
    hotspots: [
      {
        x: 78,
        y: 55,
        label: 'Cử chỉ đón nhận',
        whisper: 'Cô thiếu nữ không rụt rè hay nghi ngại — nàng mở rộng vạt áo đón trọn những đóa hoa.',
      },
      {
        x: 42,
        y: 45,
        label: 'Vẻ đẹp của sự phai tàn',
        whisper: 'Những mảng vữa đã mất theo thế kỷ nhắc ta rằng vẻ đẹp mong manh càng đáng nâng niu.',
      },
    ],
  },
  {
    id: 'davinci-mona-lisa',
    week: 2,
    museumId: 'louvre',
    titleVi: 'Nàng Mona Lisa',
    titleOriginal: 'La Joconde (Mona Lisa)',
    artist: 'Leonardo da Vinci',
    year: '1503 – 1519',
    medium: 'Sơn dầu trên gỗ dương · Salle des États',
    aspectRatio: 'portrait',
    imageUrl: wiki('Mona Lisa, by Leonardo da Vinci, from C2RMF retouched.jpg'),
    palette: ['#A88B5A', '#56614A', '#2B251E'],
    lessonTagline: 'Mỉm cười dịu dàng trước những điều bí ẩn và chưa rõ phía trước',
    dadeQuote:
      '«Sau lưng nàng là một khung cảnh hoang vu, mờ sương và khó đoán — y như tương lai vậy. Thế nhưng nàng vẫn chọn mỉm cười với cuộc sống.»',
    shortStory:
      'Mona mang trùng tên với bức chân dung nổi tiếng nhất hành tinh. Giữa đám đông chen chúc giơ điện thoại chụp ảnh ở Louvre, Dadé giúp cháu gái luồn lên hàng đầu để thật sự *nhìn* nàng La Joconde bằng đôi mắt trần. Leonardo da Vinci đã giữ bức tranh bên mình suốt 16 năm cho đến lúc qua đời.',
    meaning:
      'Kỹ thuật *sfumato* xóa nhòa mọi đường viền cứng nhắc quanh khóe môi và đôi mắt, khiến nụ cười của Mona Lisa thay đổi theo góc nhìn và tâm trạng người xem. Phía sau nàng là những con đường quanh co dẫn vào vùng núi sương mù hoang vắng.',
    lesson:
      'Ta không thể kiểm soát hết những khúc quanh mờ mịt phía trước. Nhưng ta luôn có quyền giữ cho mình một nụ cười điềm tĩnh, nhân hậu và bao dung trước cuộc đời.',
    memoryAnchor: 'Một nụ cười khẽ giữa làn sương sfumato và dãy núi vô định phía sau.',
    hotspots: [
      {
        x: 50,
        y: 38,
        label: 'Nụ cười Sfumato',
        whisper: 'Nhìn thẳng vào môi nàng, nụ cười như tan biến; nhìn vào mắt nàng, nụ cười lại hiện lên.',
      },
      {
        x: 20,
        y: 44,
        label: 'Khung cảnh hoang vu',
        whisper: 'Con đường uốn lượn vào màn sương phía sau tượng trưng cho những bất định của tương lai.',
      },
      {
        x: 49,
        y: 79,
        label: 'Đôi tay thư thái',
        whisper: 'Hai bàn tay đặt nhẹ lên nhau tạo nên cảm giác bình an tuyệt đối giữa thế giới chao đảo.',
      },
    ],
  },
  {
    id: 'raphael-belle-jardiniere',
    week: 3,
    museumId: 'louvre',
    titleVi: 'Nàng làm vườn xinh đẹp',
    titleOriginal: 'La Belle Jardinière',
    artist: 'Raphaël',
    year: '1507 – 1508',
    medium: 'Sơn dầu trên gỗ · Grande Galerie',
    aspectRatio: 'portrait',
    imageUrl: wiki('La-belle-jardiniere.jpg'),
    palette: ['#5D82A6', '#B85042', '#9C8E5E'],
    lessonTagline: 'Nuôi dưỡng sự điềm tĩnh và cân bằng nội tâm giữa thế giới ồn ào',
    dadeQuote:
      '«Khi mọi thứ xung quanh gào thét và xô đẩy, hãy dựng trong lòng mình một hình tam giác vững chãi và bầu trời trong vắt như tranh Raphaël.»',
    shortStory:
      'Sau một tuần căng thẳng ở trường học và những ánh mắt tò mò từ bạn bè, Mona đến Louvre trong tâm trạng bồn chồn. Dadé dẫn cô bé dừng lại trước bức *La Belle Jardinière* của thiên tài trẻ Raphaël — người đã tạo nên chuẩn mực tuyệt đối về sự hài hòa và tĩnh tại.',
    meaning:
      'Raphaël sắp đặt ba nhân vật trong một bố cục hình kim tự tháp hoàn hảo, tạo cảm giác vững chãi và bình yên tức thì. Bầu trời xanh ngắt dần chuyển sang sắc vàng dịu ở đường chân trời, không có kịch tính dữ dội, chỉ có sự bình thản.',
    lesson:
      'Sự bình thản không phải là vô cảm, mà là khả năng giữ tâm trí đứng vững trước những phán xét và xáo trộn bên ngoài. Khi bên trong cân bằng, thế giới bên ngoài sẽ thôi làm ta tổn thương.',
    memoryAnchor: 'Bố cục kim tự tháp vững chãi dưới bầu trời xanh trong vắt không gợn mây.',
    hotspots: [
      {
        x: 49,
        y: 26,
        label: 'Ánh nhìn điềm tĩnh',
        whisper: 'Đôi mắt cúi xuống đầy dịu dàng tạo nên một không gian an toàn, không vội vã.',
      },
      {
        x: 46,
        y: 65,
        label: 'Bố cục kim tự tháp',
        whisper: 'Ba nhân vật gắn kết thành hình tam giác cân đối mang lại cảm giác bình yên ngay lập tức.',
      },
    ],
  },
  {
    id: 'titian-concert-champetre',
    week: 4,
    museumId: 'louvre',
    titleVi: 'Buổi hòa nhạc đồng quê',
    titleOriginal: 'Le Concert champêtre',
    artist: 'Titien (Titian)',
    year: 'k. 1509',
    medium: 'Sơn dầu trên vải · Salle des États',
    aspectRatio: 'landscape',
    imageUrl: wiki('Le Concert champêtre, by Titian, from C2RMF retouchedFXD.jpg'),
    palette: ['#7E623C', '#9E3D2E', '#4F6346'],
    lessonTagline: 'Hòa mình vào niềm vui giản dị của âm nhạc, thiên nhiên và tình bạn',
    dadeQuote:
      '«Mona à, cháu có nghe thấy tiếng đàn lute và tiếng suối chảy trong bức tranh này không? Hạnh phúc đôi khi chỉ là ngồi dưới bóng cây cùng những người ta thương.»',
    shortStory:
      'Trong phòng tranh lớn cạnh *Mona Lisa*, Dadé chỉ cho cháu thấy một bức họa ấm áp ngập tràn sắc vàng mật ong của thành Venice. Hai chàng trai trẻ đang gảy đàn giữa đồng cỏ, còn hai nàng thơ của âm nhạc và thi ca hiện diện bên cạnh — như thể nghệ thuật chỉ hiện hình khi trái tim biết lắng nghe.',
    meaning:
      'Titian là bậc thầy của màu sắc ấm áp và ánh sáng chiều tà. Hai người phụ nữ trong tranh không hề giao tiếp với hai chàng trai, bởi họ là hiện thân vô hình của cảm hứng thi ca và âm nhạc đang ngân vang trong không gian.',
    lesson:
      'Đừng quên nuôi dưỡng phần thi vị của tâm hồn. Giữa những lo toan thường nhật, âm nhạc, thiên nhiên và những cuộc trò chuyện chân thành chính là nguồn nước mát giữ cho lòng ta không khô cằn.',
    memoryAnchor: 'Ánh nắng mật ong thành Venice phủ lên tiếng đàn giữa đồng cỏ chiều.',
    hotspots: [
      {
        x: 48,
        y: 54,
        label: 'Người gảy đàn lute',
        whisper: 'Cả hai chàng trai đều chìm đắm vào âm thanh — minh chứng rằng cái đẹp kết nối mọi tầng lớp.',
      },
      {
        x: 18,
        y: 60,
        label: 'Nàng thơ bên giếng nước',
        whisper: 'Dòng nước trong đổ vào giếng tượng trưng cho nguồn cảm hứng bất tận của nghệ thuật.',
      },
    ],
  },
  {
    id: 'michelangelo-dying-slave',
    week: 5,
    museumId: 'louvre',
    titleVi: 'Người nô lệ đang hấp hối',
    titleOriginal: "L'Esclave mourant",
    artist: 'Michel-Ange (Michelangelo)',
    year: '1513 – 1515',
    medium: 'Điêu khắc đá cẩm thạch · Phòng Michel-Ange',
    aspectRatio: 'portrait',
    imageUrl: wiki('Dying slave Louvre MR 1590, Louvre.jpg'),
    palette: ['#D9CFC1', '#8A8073', '#24211E'],
    lessonTagline: 'Khao khát tự do có thể cất lên ngay cả khi ta cảm thấy bị trói buộc',
    dadeQuote:
      '«Michelangelo nói bức tượng đã nằm sẵn trong khối đá, ông chỉ gọt bỏ phần đá thừa để giải phóng nó. Con người cũng vậy — tự do bắt đầu từ bên trong.»',
    shortStory:
      'Hôm nay hai ông cháu xuống tầng trệt ngắm điêu khắc. Mona chạm nhẹ ánh mắt vào bức tượng đá cẩm thạch cao hơn hai mét: chàng trai trẻ nhắm mắt, một tay vắt lên đầu, ngực bị quấn dải băng trói nhưng gương mặt lại thanh thản đến lạ kỳ — không biết chàng đang đau đớn hay đang chìm vào giấc mơ tự do.',
    meaning:
      'Michelangelo cố ý để phần chân tượng và con khỉ phía sau còn thô ráp chưa chạm xong (*non-finito*), tạo nên sự tương phản mạnh mẽ giữa phần thân người mềm mại như có hơi thở và khối đá nặng nề đang níu giữ.',
    lesson:
      'Ai cũng có những sợi dây vô hình trói buộc mình — nỗi sợ, bệnh tật hay định kiến. Nhưng không một sợi dây nào có thể giam cầm được khát vọng tự do và phẩm giá của tâm hồn.',
    memoryAnchor: 'Chàng trai bằng đá cẩm thạch vươn vai thoát khỏi khối đá thô ráp.',
    hotspots: [
      {
        x: 48,
        y: 24,
        label: 'Gương mặt thanh thản',
        whisper: 'Đôi mắt khép hờ không mang vẻ kinh hoàng mà mang sự giải thoát nhẹ nhõm.',
      },
      {
        x: 52,
        y: 52,
        label: 'Dải băng trói trước ngực',
        whisper: 'Dải băng mỏng manh cho thấy sự trói buộc chỉ nằm ở bên ngoài, không thể chạm tới linh hồn.',
      },
    ],
  },
  {
    id: 'hals-bohemienne',
    week: 6,
    museumId: 'louvre',
    titleVi: 'Cô gái du mục',
    titleOriginal: 'La Bohémienne',
    artist: 'Frans Hals',
    year: 'k. 1628',
    medium: 'Sơn dầu trên gỗ · Cánh Richelieu',
    aspectRatio: 'portrait',
    imageUrl: wiki('La Bohémienne - Frans Hals - Musée du Louvre Peintures MI 926.jpg'),
    palette: ['#B3835B', '#7A3E2D', '#2A231E'],
    lessonTagline: 'Sống hồn nhiên, phóng khoáng và tận hưởng trọn vẹn từng khoảnh khắc',
    dadeQuote:
      '«Nhìn nét cọ phóng khoáng của Frans Hals kìa! Không gò bó, không giả tạo — cô gái này dạy ta cách cười thật tươi và sống trọn vẹn cho hiện tại.»',
    shortStory:
      'Sau nhiều bức họa trang nghiêm thời Phục Hưng, Mona bật cười thích thú trước bức chân dung rạng rỡ của Frans Hals. Cô gái tóc xõa tự nhiên, má ửng hồng, ánh mắt tinh nghịch liếc sang bên như vừa nghe một câu chuyện vui ngay ngoài khung tranh.',
    meaning:
      'Frans Hals vẽ bằng những nét cọ nhanh, dứt khoát và đầy năng lượng — trước cả trường phái Ấn tượng hơn hai thế kỷ! Ông không cố biến nhân vật thành tượng đài mà bắt trọn khoảnh khắc sống động nhất của một con người bằng xương bằng thịt.',
    lesson:
      'Đừng quá nghiêm trọng hóa bản thân hay sống mãi trong khuôn phép nặng nề. Sự hồn nhiên, niềm vui sống tự nhiên và ánh mắt biết đùa vui là liều thuốc kỳ diệu giữ cho tâm hồn luôn trẻ trung.',
    memoryAnchor: 'Ánh mắt tinh nghịch và nụ cười phóng khoáng giữa những nét cọ tự do.',
    hotspots: [
      {
        x: 52,
        y: 38,
        label: 'Ánh mắt liếc tinh nghịch',
        whisper: 'Cô gái không nhìn thẳng cứng nhắc mà liếc sang bên, tạo cảm giác như nàng đang trò chuyện cùng ta.',
      },
      {
        x: 42,
        y: 68,
        label: 'Nét cọ táo bạo',
        whisper: 'Những vệt sơn trắng trên cổ áo được quệt cực nhanh nhưng lại tạo hiệu ứng vải mềm sống động.',
      },
    ],
  },
  {
    id: 'rembrandt-self-portrait',
    week: 7,
    museumId: 'louvre',
    titleVi: 'Chân dung tự họa bên giá vẽ',
    titleOriginal: 'Autoportrait au chevalet et à l’appuie-main de peintre',
    artist: 'Rembrandt van Rijn',
    year: '1660',
    medium: 'Sơn dầu trên vải · Cánh Richelieu',
    aspectRatio: 'portrait',
    imageUrl: wiki('Rembrandt, Auto-portrait, 1660.jpg'),
    palette: ['#9A744B', '#4A3625', '#1C1612'],
    lessonTagline: 'Can đảm nhìn thẳng vào chính mình — cả ánh sáng lẫn vết hằn bóng tối',
    dadeQuote:
      '«Rembrandt không giấu đi một nếp nhăn hay nỗi buồn nào. Tự biết mình nghĩa là dám yêu cả phần sáng rực lẫn phần chìm trong bóng tối của bản thân.»',
    shortStory:
      'Năm 1660, Rembrandt đã mất vợ, mất con, phá sản và phải bán sạch tài sản. Thế nhưng ở tuổi 54, ông vẫn đứng trước gương và vẽ chính mình với bảng màu, cây cọ và chiếc mũ vải trắng giản dị. Dadé kể rằng suốt đời mình, Rembrandt vẽ gần một trăm bức tự họa như một cuốn nhật ký trung thực đến tàn nhẫn.',
    meaning:
      'Kỹ thuật tương phản sáng-tối (*chiaroscuro*) làm nổi bật gương mặt đầy vết hằn thời gian từ nền tối sâu thẳm. Rembrandt không trang điểm cho nỗi đau; ông nhìn thẳng vào người xem với ánh mắt vừa mỏi mệt vừa kiêu hãnh.',
    lesson:
      'Đừng sợ những khuyết điểm, nỗi buồn hay sự yếu đuối của mình. Can đảm đối diện với con người thật — không tô vẽ, không trốn chạy — là cội nguồn của sự trưởng thành sâu sắc nhất.',
    memoryAnchor: 'Ánh sáng chiaroscuro rọi lên gương mặt không giấu giếm một vết hằn nào.',
    hotspots: [
      {
        x: 47,
        y: 35,
        label: 'Ánh mắt trung thực',
        whisper: 'Ánh mắt nhìn thẳng vào gương và vào chính ta — không cầu xin thương hại, chỉ có sự thấu hiểu.',
      },
      {
        x: 68,
        y: 72,
        label: 'Bảng màu và cây cọ',
        whisper: 'Dù mất hết gia sản, ông vẫn nắm chặt cây cọ — biểu tượng cho điều còn lại sau mọi mất mát.',
      },
    ],
  },
  {
    id: 'vermeer-astronomer',
    week: 8,
    museumId: 'louvre',
    titleVi: 'Nhà thiên văn học',
    titleOriginal: "L'Astronome",
    artist: 'Johannes Vermeer',
    year: '1668',
    medium: 'Sơn dầu trên vải · Cánh Richelieu',
    aspectRatio: 'portrait',
    imageUrl: wiki('Johannes Vermeer - The Astronomer - 1668.jpg'),
    palette: ['#B59D6E', '#3A4F5A', '#26221C'],
    lessonTagline: 'Sự tò mò và khao khát hiểu biết là ngọn đèn soi sáng cả vũ trụ',
    dadeQuote:
      '«Chỉ cần một ô cửa sổ nhỏ và một trái tim biết đặt câu hỏi, cả bầu trời sao cũng sẽ nằm gọn trong tầm tay cháu.»',
    shortStory:
      'Bức tranh nhỏ bé đến bất ngờ — chỉ lớn hơn một khung ảnh gia đình một chút — nhưng lại chứa đựng cả vũ trụ. Trong căn phòng yên tĩnh ở Delft thế kỷ XVII, ánh sáng ban ngày len qua cửa kính màu, rọi vào vị học giả mặc áo choàng xanh đang khẽ đưa tay chạm vào quả cầu thiên thể.',
    meaning:
      'Ngón tay nhà thiên văn vừa chạm nhẹ lên quả cầu sao như thể đang lắng nghe nhịp đập của vũ trụ. Ánh sáng từ cửa sổ chiếu từ trái sang phải tượng trưng cho ánh sáng của trí tuệ và sự khai mở.',
    lesson:
      'Thế giới sẽ không bao giờ trở nên chật hẹp nếu ta còn giữ được sự ngạc nhiên và trí tò mò. Hãy luôn đặt câu hỏi, luôn học hỏi — vì tri thức giúp ta nhìn thấy những chân trời mà đôi mắt thường không chạm tới.',
    memoryAnchor: 'Ánh nắng qua ô cửa nhỏ rọi lên bàn tay khẽ chạm vào quả cầu sao.',
    hotspots: [
      {
        x: 42,
        y: 52,
        label: 'Bàn tay chạm vào các vì sao',
        whisper: 'Tri thức không phải để chiếm hữu vũ trụ, mà để chạm vào nó với lòng kính ngưỡng.',
      },
      {
        x: 18,
        y: 35,
        label: 'Ánh sáng bên khung cửa',
        whisper: 'Vermeer biến nguồn sáng tự nhiên thành nhân vật chính của toàn bộ căn phòng.',
      },
    ],
  },
  {
    id: 'poussin-arcadie',
    week: 9,
    museumId: 'louvre',
    titleVi: 'Những người mục đồng xứ Arcadia',
    titleOriginal: "Les Bergers d'Arcadie (Et in Arcadia ego)",
    artist: 'Nicolas Poussin',
    year: 'k. 1638 – 1640',
    medium: 'Sơn dầu trên vải · Cánh Richelieu',
    aspectRatio: 'landscape',
    imageUrl: wiki("Les Bergers d'Arcadie - Nicolas Poussin - Musée du Louvre Peintures INV 7300 ; MR 2339.jpg"),
    palette: ['#A67C52', '#4D6B82', '#3F4A36'],
    lessonTagline: 'Nhận thức về sự hữu hạn của thời gian khiến từng ngày sống trở nên vô giá',
    dadeQuote:
      '«Dòng chữ khắc trên bia đá nói rằng: "Ta cũng có mặt ở thiên đường Arcadia". Chính vì không gì là mãi mãi nên mỗi buổi chiều ta ở bên nhau mới quý giá đến thế.»',
    shortStory:
      'Giữa vùng đất thần thoại Arcadia yên bình, ba người mục đồng dừng bước trước một ngôi mộ đá phủ rêu và cúi xuống đọc dòng chữ Latinh khắc mờ: *Et in Arcadia ego*. Người phụ nữ trang nghiêm đứng bên phải đặt tay lên vai chàng trai như đang lặng lẽ giải thích ý nghĩa sâu xa của cuộc đời.',
    meaning:
      'Bức tranh không mang nỗi bi quan mà toát lên vẻ trang nghiêm, thanh thản của triết học Khắc kỷ. Bóng cánh tay người mục đồng đổ lên bia đá giống như chiếc kim đồng hồ mặt trời đang lặng lẽ đếm thời gian.',
    lesson:
      'Biết rằng thời gian và ánh sáng đều hữu hạn không phải để ta sợ hãi, mà để ta sống sâu sắc hơn, yêu thương chân thành hơn và không lãng phí những khoảnh khắc hiện tại.',
    memoryAnchor: 'Những người mục đồng cúi đọc dòng chữ về thời gian dưới nắng chiều Arcadia.',
    hotspots: [
      {
        x: 48,
        y: 54,
        label: 'Dòng chữ trên bia đá',
        whisper: '«Et in Arcadia ego» — lời nhắc dịu dàng rằng thời gian đi qua cả những nơi đẹp nhất.',
      },
      {
        x: 74,
        y: 44,
        label: 'Bàn tay an ủi',
        whisper: 'Người phụ nữ đại diện cho sự khôn ngoan, đón nhận quy luật tự nhiên với tâm thế bình an.',
      },
    ],
  },
  {
    id: 'champaigne-ex-voto',
    week: 10,
    museumId: 'louvre',
    titleVi: 'Lời tạ ơn năm 1662',
    titleOriginal: 'Ex-Voto de 1662',
    artist: 'Philippe de Champaigne',
    year: '1662',
    medium: 'Sơn dầu trên vải · Cánh Richelieu',
    aspectRatio: 'landscape',
    imageUrl: wiki('Philippe de Champaigne - Ex Voto - WGA4708.jpg'),
    palette: ['#8C7D6B', '#B89F7D', '#262320'],
    lessonTagline: 'Niềm hy vọng và tình yêu thương có thể mang tia sáng xuyên qua đêm tối tuyệt vọng',
    dadeQuote:
      '«Họa sĩ đã vẽ bức tranh này để tạ ơn khi cô con gái bị liệt của ông bất ngờ khỏi bệnh. Một tia nắng mảnh mai thôi cũng đủ làm bừng sáng cả căn phòng lạnh lẽo.»',
    shortStory:
      'Mona lặng người khi nghe Dadé kể câu chuyện thật đằng sau bức họa giản dị này: con gái duy nhất còn sống của Philippe de Champaigne là nữ tu Catherine bị liệt hoàn toàn hai chân suốt 14 tháng. Mẹ bề trên Agnès đã cầu nguyện không ngừng bên giường bệnh cho đến ngày điều kỳ diệu xảy ra — và người cha đã vẽ bức tranh này để ghi nhớ tia sáng ấy.',
    meaning:
      'Trong căn phòng tu viện trống trải, không có đồ trang trí xa hoa, chỉ có một dải ánh sáng chéo mảnh mai chiếu xuống từ góc trên bên trái. Chính sự tối giản khắc khổ lại làm nổi bật sức mạnh của đức tin và tình thương.',
    lesson:
      'Trong những giai đoạn tăm tối và bất lực nhất, đừng bao giờ đánh mất tia hy vọng nhỏ bé trong lòng. Tình yêu thương bền bỉ của những người ở cạnh ta có sức chữa lành vượt lên mọi dự đoán.',
    memoryAnchor: 'Một dải sáng chéo mảnh mai rọi vào căn phòng tĩnh lặng của hy vọng.',
    hotspots: [
      {
        x: 34,
        y: 26,
        label: 'Tia sáng từ trên cao',
        whisper: 'Dải sáng chéo dịu nhẹ phá vỡ sự khép kín của bức tường xám, mang theo phép màu của hy vọng.',
      },
      {
        x: 68,
        y: 56,
        label: 'Nữ tu Catherine',
        whisper: 'Cô con gái của họa sĩ — gương mặt bình an đón nhận sự hồi sinh.',
      },
    ],
  },
  {
    id: 'watteau-pierrot',
    week: 11,
    museumId: 'louvre',
    titleVi: 'Chú hề Pierrot (Gilles)',
    titleOriginal: 'Pierrot, dit autrefois Gilles',
    artist: 'Antoine Watteau',
    year: '1718 – 1719',
    medium: 'Sơn dầu trên vải · Cánh Sully',
    aspectRatio: 'portrait',
    imageUrl: wiki('Jean-Antoine Watteau - Pierrot, dit autrefois Gilles.jpg'),
    palette: ['#D9D2C5', '#7B93A3', '#4A433B'],
    lessonTagline: 'Thấu cảm với nỗi cô đơn thầm lặng đằng sau những người luôn làm ta cười',
    dadeQuote:
      '«Chú hề mặc bộ đồ trắng quá rộng kia đứng một mình trước đám đông đang cười đùa phía sau. Hãy luôn tử tế, Mona à, vì đôi khi người hay pha trò nhất lại là người cô đơn nhất.»',
    shortStory:
      'Mona đứng thật lâu trước chàng Pierrot cao lớn mặc bộ đồ lụa trắng rộng thùng thình, hai cánh tay buông thõng lúng túng. Phía sau chàng là cả đoàn kịch đang vui vẻ trò chuyện và chú lừa nhìn chằm chằm ra ngoài, nhưng dường như chẳng ai để ý đến ánh mắt buồn bã, mong manh của Pierrot.',
    meaning:
      'Watteau đặt Pierrot đứng thẳng ở tiền cảnh, tách biệt hoàn toàn khỏi đám đông ồn ã phía dưới. Bộ trang phục trắng tinh phát sáng giữa nền trời xanh nhạt biến một nhân vật hài kịch thành biểu tượng sâu sắc của sự nhạy cảm và nỗi cô đơn.',
    lesson:
      'Đừng chỉ nhìn vào chiếc mặt nạ vui vẻ mà người khác đeo lên mỗi ngày. Khả năng nhìn thấy và ôm ấp nỗi mong manh của người khác là một trong những vẻ đẹp cao quý nhất của trái tim.',
    memoryAnchor: 'Chú hề áo trắng đứng lặng giữa bầu trời cao, tay buông thõng đầy mong manh.',
    hotspots: [
      {
        x: 50,
        y: 26,
        label: 'Ánh mắt mong manh',
        whisper: 'Đôi mắt trong veo không cười — Pierrot nhìn thẳng vào ta như mong được ai đó thật sự hiểu mình.',
      },
      {
        x: 24,
        y: 78,
        label: 'Đoàn kịch phía sau',
        whisper: 'Sự náo nhiệt ở hậu cảnh càng làm nổi bật khoảng lặng cô đơn của nhân vật chính.',
      },
    ],
  },
  {
    id: 'canaletto-venice',
    week: 12,
    museumId: 'louvre',
    titleVi: 'Bến Molo nhìn từ vịnh San Marco',
    titleOriginal: 'Le Môle, vu du bassin de San Marco',
    artist: 'Canaletto',
    year: 'k. 1730 – 1755',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki('Giovanni Antonio Canal, il Canaletto - The Molo, Seen from the Bacino di San Marco - WGA03903.jpg'),
    palette: ['#8EB2C4', '#D6B98C', '#3E5259'],
    lessonTagline: 'Mở rộng tầm nhìn ra thế giới bao la và giữ lấy sự tinh tường trong từng chi tiết',
    dadeQuote:
      '«Canaletto vẽ cả thành phố Venice rộng lớn nhưng không bỏ sót một cánh buồm hay một người chèo thuyền nào. Biết nhìn rộng và nhìn kỹ giúp cuộc đời ta phong phú gấp trăm lần.»',
    shortStory:
      'Một buổi chiều Paris mưa xám xịt, Dadé đưa Mona "du lịch" sang thành phố nổi Venice qua bức phong cảnh rực nắng của Canaletto. Mặt nước xanh ngọc lấp lánh, những chiếc thuyền gondola đen bóng lướt qua trước Cung điện Tổng trấn hồng nhạt dưới bầu trời mây trắng bồng bềnh.',
    meaning:
      'Canaletto sử dụng thiết bị quang học *camera obscura* kết hợp trí tưởng tượng tài hoa để tạo ra phối cảnh rộng mở đến choáng ngợp. Hàng trăm nhân vật tí hon vẫn sống động như thật, cho thấy sức sống nhịp nhàng của một thành phố giao thương.',
    lesson:
      'Khi cảm thấy ngột ngạt trong những lo âu nhỏ bé của riêng mình, hãy bước lùi lại và mở rộng tầm mắt ra bầu trời rộng lớn. Thế giới ngoài kia còn vô vàn chân trời rực rỡ chờ ta khám phá.',
    memoryAnchor: 'Nắng vàng thành Venice phản chiếu trên mặt nước xanh ngọc đầy thuyền buồm.',
    hotspots: [
      {
        x: 52,
        y: 44,
        label: 'Cung điện Tổng trấn',
        whisper: 'Kiến trúc hồng phấn và trắng ngà đón trọn ánh nắng Địa Trung Hải.',
      },
      {
        x: 34,
        y: 76,
        label: 'Những chiếc thuyền gondola',
        whisper: 'Mỗi con thuyền nhỏ là một câu chuyện đời thường đang trôi nhẹ trên mặt vịnh.',
      },
    ],
  },
  {
    id: 'gainsborough-conversation',
    week: 13,
    museumId: 'louvre',
    titleVi: 'Cuộc trò chuyện trong công viên',
    titleOriginal: 'Conversation dans un parc',
    artist: 'Thomas Gainsborough',
    year: '1746 – 1748',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki('Thomas Gainsborough - Conversation in a Park (1746).jpg'),
    palette: ['#7D8E6B', '#C9B8A3', '#36402F'],
    lessonTagline: 'Tình yêu chân thành nằm ở sự lắng nghe dịu dàng giữa hai tâm hồn đồng điệu',
    dadeQuote:
      '«Cháu thấy không, họa sĩ vẽ chính mình và người vợ mới cưới Margaret. Họ chẳng cần trang sức lộng lẫy — chỉ cần nghiêng đầu về phía nhau dưới tán cây xanh là đủ cả thế giới.»',
    shortStory:
      'Thomas Gainsborough mới 19 tuổi khi kết hôn với Margaret Burr và vẽ bức chân dung đôi nhỏ xinh này. Hai vợ chồng trẻ ngồi trên băng ghế gỗ trong công viên nước Anh, chàng khẽ nghiêng người nói chuyện, nàng mỉm cười lắng nghe trong chiếc váy lụa mềm rủ xuống bãi cỏ.',
    meaning:
      'Thiên nhiên xung quanh không chỉ là phông nền — những tán cây rậm rạp, con đường uốn lượn và bầu trời dịu nhẹ như đang ôm ấp lấy đôi vợ chồng trẻ, phản chiếu sự bình yên của một tình yêu mới chớm.',
    lesson:
      'Những cuộc trò chuyện thật sự — nơi ta đặt điện thoại xuống, nghiêng mình lắng nghe người đối diện bằng cả trái tim — là món quà hiếm hoi và quý giá nhất ta có thể trao cho người thương.',
    memoryAnchor: 'Đôi vợ chồng trẻ nghiêng đầu trò chuyện dịu dàng dưới tán cây công viên.',
    hotspots: [
      {
        x: 42,
        y: 54,
        label: 'Cử chỉ nghiêng mình',
        whisper: 'Gainsborough hơi nghiêng về phía vợ — ngôn ngữ cơ thể giản dị nhất của sự yêu thương và trân trọng.',
      },
      {
        x: 68,
        y: 35,
        label: 'Tán cây nước Anh',
        whisper: 'Cảnh vật thơ mộng mở ra phía sau như lời chúc phúc cho chặng đường dài phía trước.',
      },
    ],
  },
  {
    id: 'gerard-eleve-interessante',
    week: 14,
    museumId: 'louvre',
    titleVi: 'Nữ học viên thú vị',
    titleOriginal: "L'Élève intéressante",
    artist: 'Marguerite Gérard',
    year: 'k. 1786',
    medium: 'Sơn dầu trên vải · Cánh Sully',
    aspectRatio: 'portrait',
    imageUrl: wiki("Fragonard et Gérard - L'élève intéressante.jpg"),
    palette: ['#C4A682', '#7A5442', '#2B2420'],
    lessonTagline: 'Sự truyền trao tri thức và niềm tin có thể chắp cánh cho cả một cuộc đời',
    dadeQuote:
      '«Bức tranh này làm ông nhớ đến hai ông cháu mình, Mona à — một người thầy già tâm huyết và một cô học trò nhỏ thông minh, tò mò đang khám phá thế giới nghệ thuật.»',
    shortStory:
      'Mona reo lên khi thấy bức tranh của nữ họa sĩ Marguerite Gérard — một trong số ít phụ nữ thành danh lừng lẫy ở thế kỷ XVIII. Trong xưởng vẽ ngập ánh sáng, một cô gái trẻ đang chăm chú ngắm bản khắc nhỏ còn người thầy bên cạnh nhẹ nhàng hướng dẫn. Chú chó nhỏ dưới sàn cũng ngước nhìn theo đầy háo hức.',
    meaning:
      'Marguerite Gérard từng là học trò và em vợ của danh họa Fragonard, rồi tự khẳng định tài năng độc lập của mình. Chất liệu lụa satin bóng mượt và ánh sáng dịu dàng tôn vinh khoảnh khắc đẹp nhất của giáo dục: sự đồng hành và khơi gợi đam mê.',
    lesson:
      'Một người dẫn đường tận tâm không nhồi nhét kiến thức mà thắp lên ngọn lửa tò mò. Hãy biết ơn những người thầy, người ông, người bạn đã kiên nhẫn chỉ cho ta cách nhìn thế giới rộng mở hơn.',
    memoryAnchor: 'Người thầy và cô học trò trẻ cùng cúi nhìn tác phẩm trong xưởng vẽ ấm áp.',
    hotspots: [
      {
        x: 48,
        y: 46,
        label: 'Khoảnh khắc truyền lửa',
        whisper: 'Ánh mắt chăm chú của cô học trò cho thấy niềm vui thuần khiết khi khám phá điều mới mẻ.',
      },
      {
        x: 62,
        y: 80,
        label: 'Nếp váy lụa tinh xảo',
        whisper: 'Marguerite Gérard nổi tiếng với kỹ thuật tả chất liệu lụa óng ả như thật.',
      },
    ],
  },
  {
    id: 'david-horaces',
    week: 15,
    museumId: 'louvre',
    titleVi: 'Lời thề của anh em nhà Horatii',
    titleOriginal: 'Le Serment des Horaces',
    artist: 'Jacques-Louis David',
    year: '1784',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki('Jacques-Louis David - Oath of the Horatii - Google Art Project.jpg'),
    palette: ['#B34032', '#C2A883', '#2B2825'],
    lessonTagline: 'Hiểu rõ cái giá của lòng dũng cảm và phân biệt nghĩa vụ với nỗi đau con người',
    dadeQuote:
      '«Bên trái là những cánh tay thẳng tắp tuyên thệ ra trận, bên phải là những người phụ nữ gục đầu khóc thương. David nhắc ta rằng mọi quyết định lớn lao đều có cái giá của nó.»',
    shortStory:
      'Đứng trước bức tranh khổng lồ mang phong cách Tân cổ điển của Jacques-Louis David, Mona cảm nhận ngay sự căng thẳng như dây đàn. Ba anh em nhà Horatii thành Rome giơ cao cánh tay đón thanh kiếm từ người cha để chiến đấu bảo vệ thành bang, trong khi ở góc phải, những người chị em của họ đau đớn tuyệt vọng vì đối thủ bên kia chiến tuyến lại chính là người thân yêu của họ.',
    meaning:
      'David chia bức tranh qua ba vòm cung đá La Mã: sự cứng rắn góc cạnh của những người đàn ông đối lập hoàn toàn với những đường cong mềm mại, bi thương của phụ nữ. Bức tranh không chỉ ca ngợi lòng quả cảm mà còn đặt câu hỏi sâu sắc về xung đột giữa bổn phận và tình cảm.',
    lesson:
      'Lòng dũng cảm thực sự không phải là sự mù quáng hay cứng nhắc, mà là dám đứng vững trước những lựa chọn khó khăn đồng thời vẫn giữ nguyên lòng trắc ẩn với nỗi đau của con người.',
    memoryAnchor: 'Ba vòm cung chia đôi lời thề thép và giọt nước mắt lặng lẽ.',
    hotspots: [
      {
        x: 50,
        y: 44,
        label: 'Ba thanh kiếm ở tâm điểm',
        whisper: 'Mọi đường phối cảnh đều hội tụ vào nắm tay người cha giơ ba thanh kiếm — đỉnh điểm của kịch tính.',
      },
      {
        x: 78,
        y: 66,
        label: 'Nỗi đau thầm lặng',
        whisper: 'Những đường cong dịu dàng bên phải nhắc nhở cái giá nhân bản đằng sau mọi cuộc chiến.',
      },
    ],
  },
  {
    id: 'benoist-madeleine',
    week: 16,
    museumId: 'louvre',
    titleVi: 'Chân dung nàng Madeleine',
    titleOriginal: 'Portrait présumé de Madeleine',
    artist: 'Marie-Guillemine Benoist',
    year: '1800',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'portrait',
    imageUrl: wiki("Marie-Guillemine Benoist - portrait d'une negresse.jpg"),
    palette: ['#D9D0C1', '#3B5E8C', '#4A3428'],
    lessonTagline: 'Mọi con người đều mang phẩm giá cao quý và quyền được nhìn nhận bình đẳng',
    dadeQuote:
      '«Chỉ vài năm sau khi nước Pháp bãi bỏ chế độ nô lệ lần đầu tiên, một nữ họa sĩ đã vẽ nàng Madeleine với vẻ đẹp và phẩm giá ngang hàng một nữ hoàng. Nghệ thuật là tiếng nói của công lý.»',
    shortStory:
      'Vào năm 1800, Marie-Guillemine Benoist đã gây chấn động Triển lãm Paris khi trưng bày bức chân dung tuyệt đẹp của Madeleine — một phụ nữ da màu sinh ra tại Guadeloupe. Thay vì vẽ nàng như nhân vật phụ hầu hạ như truyền thống cũ, Benoist đặt nàng vào trung tâm khung tranh với dải khăn trắng, tấm vải xanh và dải ruy-băng đỏ (ba màu cờ tự do của nước Pháp).',
    meaning:
      'Ánh mắt bình thản, kiêu hãnh và tư thế trang trọng của Madeleine biến bức tranh thành bản tuyên ngôn mạnh mẽ về nhân quyền và bình đẳng. Đây là một trong những bức chân dung nhân văn sâu sắc nhất tại Louvre.',
    lesson:
      'Phẩm giá con người không phụ thuộc vào màu da, xuất thân hay địa vị. Hãy nhìn mỗi con người ta gặp bằng sự tôn trọng trọn vẹn như cách Benoist đã nhìn nàng Madeleine.',
    memoryAnchor: 'Ánh nhìn kiêu hãnh và thanh cao giữa sắc trắng, xanh, đỏ của tự do.',
    hotspots: [
      {
        x: 48,
        y: 28,
        label: 'Ánh nhìn bình đẳng',
        whisper: 'Madeleine nhìn thẳng vào người xem với vẻ điềm tĩnh và tự tôn tuyệt đối.',
      },
      {
        x: 36,
        y: 74,
        label: 'Sắc xanh – trắng – đỏ',
        whisper: 'Khăn trắng, ghế xanh và dải lụa đỏ gợi nhắc lý tưởng Tự do – Bình đẳng – Bác ái.',
      },
    ],
  },
  {
    id: 'goya-sheeps-head',
    week: 17,
    museumId: 'louvre',
    titleVi: 'Tĩnh vật đầu cừu',
    titleOriginal: 'Nature morte à la tête de mouton',
    artist: 'Francisco de Goya',
    year: 'k. 1808 – 1812',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki('Bodegón con costillas y cabeza de cordero por Francisco de Goya.jpg'),
    palette: ['#A64234', '#C4A882', '#1A1614'],
    lessonTagline: 'Dám nhìn thẳng vào nỗi sợ và góc khuất mà không quay mặt đi',
    dadeQuote:
      '«Nghệ thuật không chỉ vẽ những đóa hoa hồng, Mona à. Đôi khi ta cần nhìn thẳng vào điều làm ta rùng mình để thấy nó không còn quyền lực dọa nạt ta nữa.»',
    shortStory:
      'Mona giật mình lùi lại khi thấy bức tranh: giữa nền đen đặc quánh, một chiếc đầu cừu và vài miếng sườn đỏ sẫm nằm trơ trọi trên mặt bàn. Goya vẽ nó trong những năm Tây Ban Nha chìm trong chiến tranh đẫm máu và bản thân ông đã hoàn toàn điếc đặc.',
    meaning:
      'Goya không vẽ một bữa ăn — ông vẽ thân phận mong manh của sinh mệnh trước bạo lực và cái chết. Ánh mắt mở trừng của con cừu trên nền tối gợi nên lòng trắc ẩn sâu sắc chứ không phải sự ghê rợn.',
    lesson:
      'Nỗi sợ lớn nhất thường sinh ra từ những điều ta cố tình lờ đi. Khi ta đủ dũng cảm nhìn thẳng vào nỗi đau và sự hữu hạn, lòng trắc ẩn sẽ thay thế cho nỗi khiếp đảm.',
    memoryAnchor: 'Ánh đỏ thẫm giữa nền đen nhắc ta can đảm đối diện nỗi sợ bằng lòng trắc ẩn.',
    hotspots: [
      {
        x: 34,
        y: 58,
        label: 'Ánh nhìn không khép lại',
        whisper: 'Goya biến một bức tĩnh vật thành lời chất vấn lặng lẽ về nỗi đau và chiến tranh.',
      },
      {
        x: 68,
        y: 52,
        label: 'Nét cọ táo bạo',
        whisper: 'Những vệt đỏ và trắng dày dặn biến chất liệu sơn dầu thành cảm xúc ám ảnh.',
      },
    ],
  },
  {
    id: 'friedrich-raven-tree',
    week: 18,
    museumId: 'louvre',
    titleVi: 'Cây quạ',
    titleOriginal: "L'Arbre aux corbeaux",
    artist: 'Caspar David Friedrich',
    year: 'k. 1822',
    medium: 'Sơn dầu trên vải · Cánh Richelieu',
    aspectRatio: 'landscape',
    imageUrl: wiki('Caspar David Friedrich - The Tree of Crows.jpg'),
    palette: ['#C99B6B', '#544B48', '#1F1E1E'],
    lessonTagline: 'Ngay cả giữa mùa đông khô cằn, rễ sâu vẫn nâng đỡ ta hướng về chân trời sáng',
    dadeQuote:
      '«Cây sồi già kia đã mất hết lá và bị bão táp vặn xoắn, nhưng những cành cây vẫn vươn cao lên bầu trời hoàng hôn rực rỡ. Đừng sợ vẻ u sầu — trong nó ẩn chứa sức mạnh kiên cường.»',
    shortStory:
      'Họa sĩ Lãng mạn Đức Caspar David Friedrich vẽ một cây sồi cổ thụ trụi lá đứng sừng sững trên gò mộ cổ nhìn ra biển Baltic. Đàn quạ đen bay lên từ những cành cây khẳng khiu, còn ở đường chân trời xa xôi, ánh hoàng hôn cam dịu đang lan tỏa trên mặt biển tĩnh lặng.',
    meaning:
      'Chủ nghĩa Lãng mạn không trốn tránh nỗi buồn mà biến nó thành sự chiêm nghiệm cao cả (*the sublime*). Cây sồi tuy cằn cỗi nhưng bám rễ sâu vào lòng đất và vươn những cánh tay gầy guộc chạm vào ánh sáng cuối ngày.',
    lesson:
      'Những mùa đông của cuộc đời không làm ta gục ngã nếu gốc rễ bên trong đủ sâu. Hãy kiên nhẫn đi qua nỗi cô đơn, vì phía sau những cành cây trụi lá luôn có một chân trời đang ửng sáng.',
    memoryAnchor: 'Cây sồi già vươn cành khẳng khiu lên nền trời hoàng hôn cam dịu.',
    hotspots: [
      {
        x: 50,
        y: 44,
        label: 'Cành sồi vươn cao',
        whisper: 'Những đường nét vặn xoắn như ghi dấu bao mùa bão gió nhưng vẫn không chịu khuất phục.',
      },
      {
        x: 78,
        y: 66,
        label: 'Ánh sáng nơi chân trời',
        whisper: 'Phía sau gò đất tối màu, mặt biển xa vẫn phản chiếu vệt sáng dịu dàng.',
      },
    ],
  },
  {
    id: 'turner-landscape',
    week: 19,
    museumId: 'louvre',
    titleVi: 'Phong cảnh với dòng sông và vịnh xa',
    titleOriginal: 'Paysage avec une rivière et une baie dans le lointain',
    artist: 'J.M.W. Turner',
    year: 'k. 1845',
    medium: 'Sơn dầu trên vải · Cánh Denon',
    aspectRatio: 'landscape',
    imageUrl: wiki('Joseph Mallord William Turner - Landscape with a River and a Bay in the Background - WGA23174.jpg'),
    palette: ['#E6C98F', '#9BB0B8', '#8C6E4A'],
    lessonTagline: 'Khi đường nét nhòa đi, ánh sáng tinh khiết lại trở nên rực rỡ hơn bao giờ hết',
    dadeQuote:
      '«Đây là bức tranh cuối cùng ở Louvre, Mona à. Nhìn xem: Turner đã làm tan chảy mọi ranh giới cứng nhắc — chỉ còn lại ánh sáng, hơi sương và tự do vô tận.»',
    shortStory:
      'Tuần thứ 19 khép lại chặng đường ở Louvre bằng bức tranh duy nhất của danh họa Anh J.M.W. Turner tại bảo tàng này. Mona ngỡ ngàng: chẳng còn những đường viền sắc nét như thời Phục Hưng nữa, cả dòng sông, bờ vịnh và bầu trời như hòa tan vào nhau trong một biển vàng rực rỡ và sương xanh dịu nhẹ.',
    meaning:
      'Ở cuối đời, Turner nhận ra rằng ánh sáng quan trọng hơn hình khối. Bức tranh này chính là chiếc cầu nối hoàn hảo đưa hai ông cháu rời khỏi nghệ thuật cổ điển Louvre để bước sang thế giới ánh sáng rực rỡ của Bảo tàng Orsay.',
    lesson:
      'Đôi khi mắt mờ đi hay mọi thứ trở nên mơ hồ không phải là mất mát, mà là lúc ta học cách cảm nhận thế giới bằng ánh sáng, bầu không khí và cảm xúc thuần khiết nhất.',
    memoryAnchor: 'Dòng sông và bầu trời hòa tan trong biển ánh sáng vàng rực của Turner.',
    hotspots: [
      {
        x: 52,
        y: 45,
        label: 'Biển ánh sáng hòa tan',
        whisper: 'Không còn đường biên giữa đất và trời — mọi vật đều được dệt bằng ánh sáng thuần khiết.',
      },
      {
        x: 26,
        y: 64,
        label: 'Cầu nối sang kỷ nguyên mới',
        whisper: 'Sự phóng khoáng của Turner đã truyền cảm hứng trực tiếp cho Monet và trường phái Ấn tượng.',
      },
    ],
  },
];
