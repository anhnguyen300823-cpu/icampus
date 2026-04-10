import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin, MessageCircle, Plus, Send, X, RefreshCw,
  Image as ImageIcon, Heart, Share2,
  Sparkles, LogIn, Grid, List as ListIcon, Camera, ChevronLeft, User, Library,
  Volume2, VolumeX
} from 'lucide-react';
import introVideo from './assets/ssstik.io_1775737389388.mp4';

// --- MOCK DATA ---
const MOCK_USER = {
  name: 'Nguyễn Văn A',
  avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
};

const MOCK_LOCATION = {
  name: 'Sân trường KHTN',
  checkins: '2.4k',
  cover: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80',
  description: 'Nơi lưu giữ thanh xuân của biết bao thế hệ sinh viên.'
};

const MOCK_POSTS = [
  {
    id: 1,
    user: { name: 'Trần B', avatar: 'https://i.pravatar.cc/150?img=32' },
    time: '2 phút trước',
    content: 'Trời hôm nay đẹp quá, thư giãn xíu trước giờ học 🍃',
    image: null,
    likes: 12,
    comments: 3
  },
  {
    id: 2,
    user: { name: 'Lê C', avatar: 'https://i.pravatar.cc/150?img=47' },
    time: '15 phút trước',
    content: 'View hoàng hôn từ sân trường hôm nay đỉnh thực sự. Tiếc là không có người ngắm cùng 🥺',
    image: 'https://images.unsplash.com/photo-1498654896293-37aacf113fd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    likes: 145,
    comments: 12
  },
  {
    id: 3,
    user: { name: 'Phạm D', avatar: 'https://i.pravatar.cc/150?img=12' },
    time: '1 giờ trước',
    content: 'Căng tin đông quá, có ai pass lại chỗ không? Trưa rồi đói rã rời 😭',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    likes: 45,
    comments: 18
  },
  {
    id: 4,
    user: { name: 'Hoàng E', avatar: 'https://i.pravatar.cc/150?img=60' },
    time: '2 giờ trước',
    content: 'Mới nhặt được thẻ sinh viên của bạn nào rơi ở ghế đá số 3 nha. Mình gửi lại ở quầy bảo vệ rồi nhé.',
    image: null,
    likes: 230,
    comments: 5
  },
  {
    id: 5,
    user: { name: 'Vũ F', avatar: 'https://i.pravatar.cc/150?img=11' },
    time: '3 giờ trước',
    content: 'Đang học bài mà bé mèo này ra làm nũng, mất tập trung quá đi mất 🐈',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    likes: 512,
    comments: 42
  },
  {
    id: 6,
    user: { name: 'Đặng G', avatar: 'https://i.pravatar.cc/150?img=5' },
    time: '4 giờ trước',
    content: 'Góc quen thuộc mỗi khi chạy deadline. Cà phê ở đây luôn đỉnh! ☕',
    image: null,
    likes: 89,
    comments: 7
  }
];

const MOCK_CHAT = [
  { sender: 'ai', text: 'Chào bạn! Mình là trợ lý AI ở đây. Bạn muốn biết thêm gì về Sân trường KHTN?' },
];

const MOCK_HIGHLIGHTS = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    caption: 'Lễ tốt nghiệp 2024',
    description: 'Hôm nay là một ngày thực sự đặc biệt, đánh dấu cột mốc quan trọng trong cuộc đời của biết bao sinh viên. Lễ tốt nghiệp năm 2024 tại Trường Đại học Khoa học Tự nhiên diễn ra trong không khí trang trọng nhưng cũng đầy cảm xúc. Từng nụ cười rạng rỡ, từng giọt nước mắt nghẹn ngào khi nhận được tấm bằng cử nhân, kỹ sư sau bao năm tháng nỗ lực miệt mài trên giảng đường. Những bó hoa tươi thắm, những cái ôm siết chặt từ gia đình, thầy cô và bạn bè như tiếp thêm sức mạnh cho một hành trình mới rộng mở phía trước. Sân trường hôm nay rợp bóng những chiếc áo thụng đen, tiếng cười nói rộn rã hòa cùng ánh nắng rực rỡ của ngày đầu hè. Ký ức về những đêm thức trắng chạy deadline, những buổi ôn thi căng thẳng ở thư viện, hay những phút giây thư giãn ngoài căng tin giờ đây đã trở thành những kỷ niệm đẹp đẽ không thể nào quên. Chúc tất cả các tân cử nhân, tân kỹ sư sẽ luôn giữ vững nhiệt huyết, tự tin bước vào đời và gặt hái được nhiều thành công rực rỡ trên con đường sự nghiệp sắp tới!'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    caption: 'Ngày hội sinh viên',
    description: 'Sự kiện thường niên thu hút đông đảo sinh viên toàn trường với hàng loạt hoạt động bùng nổ. Gian hàng ẩm thực, các trò chơi dân gian, minigame nhận quà liền tay tạo ra không khí vô cùng sôi động. Buổi tối bùng nổ with đêm nhạc EDM cực căng tại sân trường. Hàng nghìn cánh tay giơ lên cùng nhịp beat âm nhạc mạnh mẽ, thắp sáng cả một góc sân. Đây chính là nét văn hóa không thể thiếu mang đến sức trẻ và tinh thần tập thể vững mạnh cho mọi khóa sinh viên.'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    caption: 'CLB Âm nhạc diễn tập',
    description: 'Bao gồm những thành viên tinh anh nhất của CLB Guitar và Thanh nhạc. Nhóm đang gấp rút chuẩn bị cho đêm Gala cuối năm. Mọi âm thanh từ tiếng trống Cajon rộn rã, tiếng guitar mộc mạc và giọng hát cao vút hòa quyện vào nhau, thu hút đông đảo sinh viên dừng bước tại sảnh B. Một góc sân nho nhỏ bỗng chốc trở thành sân khấu dã chiến cực xịn xò. Từng giọt mồ hôi rơi trên phím đàn, ánh mắt say sưa cùng nốt nhạc đã dệt nên một bức tranh thanh xuân nhiệt huyết.'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    caption: 'Thi đấu thể thao',
    description: 'Sân bóng rổ hôm nay chật kín khán giả với trận chung kết nảy lửa. Mỗi pha bóng đẹp, mỗi cú cướp bóng đều đi kèm tiếng hò reo vang dội. Mồ hôi ướt đẫm áo nhưng ý chí thi đấu vẫn hừng hực. Ngoài rìa sân, đội cổ vũ đã chuẩn bị sẵn cờ và trống để tiếp năng lượng cho đội nhà. Thể thao không chỉ rèn luyện sức khỏe mà còn mang ý nghĩa tinh thần quyết tâm cao vì màu cờ sắc áo của khoa.'
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1525926472898-a083a2bb6bf1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
    caption: 'Giao lưu học thuật',
    description: 'Hội trường A hôm nay ngập tràn những ý tưởng sáng tạo trong chuỗi seminar học thuật. Các diễn giả khách mời đến từ các công ty công nghệ lớn chia sẻ xu hướng phát triển về AI và Big Data. Sinh viên háo hức đặt hàng chục câu hỏi xoay quanh tương lai nghề nghiệp và con đường thăng tiến. Nhiều nhóm đã nhanh tay xin được thông tin mạng lưới để tìm kiếm cơ hội thực tập ngay trên ghế nhà trường.'
  },
];

// --- COMPONENTS ---

const IntroScreen = ({ onEnter }) => {
  const [isMuted, setIsMuted] = useState(true);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black overflow-hidden">
      <video
        autoPlay
        muted={isMuted}
        playsInline
        onEnded={() => onEnter()}
        className="absolute inset-0 w-full h-full object-cover"
        src={introVideo}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
      <div className="absolute top-8 left-6 z-20">
        <button
          onClick={() => setIsMuted(!isMuted)}
          className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shadow-xl hover:bg-white/20"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>
      <div className="relative z-10 w-full flex flex-col items-center justify-end pb-16 px-6 h-full animate-in fade-in duration-700">
        <button
          onClick={onEnter}
          className="relative px-12 py-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center group overflow-hidden active:scale-95 transition-all duration-300 shadow-2xl hover:bg-white/20"
        >
          <span className="text-white font-bold text-lg tracking-wide relative z-10">Khám phá</span>
        </button>
      </div>
    </div>
  );
};

const LocationHeader = () => (
  <header className="relative w-full h-60 md:h-80 lg:h-96 shrink-0 sticky top-0 z-30 transition-all duration-500">
    <img src={MOCK_LOCATION.cover} alt="Cover" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-transparent"></div>
    <div className="absolute top-0 w-full p-4 md:p-6 lg:p-10 flex justify-between items-center z-10">
      <div className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center p-1.5 md:p-2 shadow-lg border border-white/10 active:scale-105 transition-all cursor-pointer">
        <img src="https://cdn.haitrieu.com/wp-content/uploads/2022/11/Logo-ICTU.png" alt="ICTU Logo" className="w-full h-full object-contain brightness-110 drop-shadow-md" />
      </div>
      <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 overflow-hidden border border-white/10 shadow-lg">
        <img src={MOCK_USER.avatar} alt="User" className="w-full h-full object-cover" />
      </div>
    </div>
    <div className="absolute bottom-0 left-0 w-full p-5 md:p-8 lg:p-12 flex items-end justify-between">
      <div className="space-y-1 md:space-y-3">
        <div className="flex items-center gap-2 text-purple-400 text-xs md:text-sm font-bold tracking-wider uppercase mb-1 drop-shadow-sm">
          <MapPin size={14} />
          <span>Đang check-in tại</span>
        </div>
        <h2 className="text-2xl md:text-4xl lg:text-5xl font-black text-white tracking-tight drop-shadow-lg">{MOCK_LOCATION.name}</h2>
        <div className="flex items-center gap-4 text-sm md:text-base text-gray-300 font-medium">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.6)]"></span>
            <span>{MOCK_LOCATION.checkins} người ở đây</span>
          </div>
        </div>
      </div>
    </div>
  </header>
);

const HighlightMediaCarousel = ({ activeIndex, onIndexChange }) => {
  const containerRef = useRef(null);
  const handleScroll = () => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const scrollCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(container.children).forEach((child) => {
      const indexStr = child.getAttribute('data-index');
      if (indexStr === null) return;
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const diff = Math.abs(childCenter - scrollCenter);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = parseInt(indexStr, 10);
      }
    });
    if (closestIdx !== activeIndex) onIndexChange(closestIdx);
  };
  return (
    <div className="w-full pt-6 md:pt-10 pb-2">
      <div ref={containerRef} onScroll={handleScroll} className="flex items-center gap-4 md:gap-8 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4 md:px-12">
        <div className="shrink-0 w-[5vw] md:w-[10vw]" />
        {MOCK_HIGHLIGHTS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <div key={item.id} data-index={index} className={`relative shrink-0 snap-center rounded-2xl md:rounded-[2rem] overflow-hidden transition-all duration-500 ease-out cursor-pointer ${isActive ? 'w-[75%] md:w-[60%] lg:w-[45%] h-[220px] md:h-[340px] scale-100 opacity-100 shadow-[0_20px_50px_rgba(0,0,0,0.4)] border border-white/10' : 'w-[45%] md:w-[35%] lg:w-[25%] h-[180px] md:h-[280px] scale-90 opacity-60 border border-[#2a2a2a]'}`} onClick={() => {
              const container = containerRef.current;
              const child = container.querySelector(`[data-index="${index}"]`);
              if (container && child) container.scrollTo({ left: child.offsetLeft - container.clientWidth / 2 + child.offsetWidth / 2, behavior: 'smooth' });
            }}>
              <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.05]" alt={item.caption} />
              <div className={`absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/95 via-black/30 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40'}`}></div>
              <div className={`absolute bottom-5 left-5 right-5 md:bottom-8 md:left-8 transition-all duration-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-1'}`}>
                <p className="text-white text-sm md:text-xl font-black truncate drop-shadow-md tracking-tight">{item.caption}</p>
              </div>
            </div>
          );
        })}
        <div className="shrink-0 w-[5vw] md:w-[10vw]" />
      </div>
    </div>
  );
};

const EventDescription = ({ event }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  useEffect(() => setIsExpanded(false), [event.id]);
  return (
    <div className="px-6 md:px-20 lg:px-32 mt-6 md:mt-12 mb-3 relative z-10 animate-in fade-in duration-500">
      <div className={`relative overflow-hidden transition-all duration-700 ease-in-out ${isExpanded ? 'max-h-[1200px]' : 'max-h-[5rem] md:max-h-[8rem]'}`}>
        <p className={`text-gray-400 text-sm md:text-lg lg:text-xl leading-relaxed md:leading-loose transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'line-clamp-3 md:line-clamp-4'}`}>{event.description}</p>
        {!isExpanded && <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-[#0f0f0f] to-transparent pointer-events-none" />}
      </div>
      <button onClick={() => setIsExpanded(!isExpanded)} className="mt-4 text-purple-400 font-black text-sm md:text-lg hover:text-purple-300 active:scale-95 transition-all outline-none py-1 border-b-2 border-purple-500/20">{isExpanded ? 'Thu gọn' : 'Đọc thêm'}</button>
    </div>
  );
};

const StatusCard = ({ post, onMediaClick }) => (
  <div className="bg-[#1a1a1a] p-5 md:p-8 rounded-[2rem] md:rounded-[2.5rem] mx-4 md:mx-0 mb-6 md:mb-10 shadow-2xl border border-white/[0.04] hover:border-white/10 transition-all duration-300">
    <div className="flex items-center gap-4 mb-5">
      <img src={post.user.avatar} className="w-10 h-10 md:w-14 md:h-14 rounded-full object-cover border-2 border-white/10 shrink-0" alt="Avatar" />
      <div className="flex flex-col">
        <span className="font-bold text-gray-100 text-[15px] md:text-lg tracking-tight">{post.user.name}</span>
        <span className="text-xs md:text-sm text-gray-500 font-semibold">{post.time}</span>
      </div>
    </div>
    <p className="text-[15px] md:text-lg leading-relaxed text-gray-300 mb-6 font-medium max-w-none md:max-w-4xl">{post.content}</p>
    {post.image && (
      <div className="w-full rounded-2xl md:rounded-3xl overflow-hidden mb-6 relative cursor-pointer active:scale-[0.99] transition-transform shadow-2xl overflow-hidden group" onClick={() => onMediaClick(post.image)}>
        <img src={post.image} className="w-full object-cover max-h-[350px] md:max-h-[600px] transition-transform duration-700 group-hover:scale-105" alt="Post image" loading="lazy" />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500"></div>
      </div>
    )}
    <div className="flex items-center gap-8 md:gap-12 pt-1">
      <button className="flex items-center gap-2.5 text-gray-400 hover:text-pink-500 transition-colors group">
        <div className="p-2 rounded-full group-hover:bg-pink-500/10 transition-colors"><Heart size={22} className="group-hover:fill-pink-500 md:w-6 md:h-6" /></div>
        <span className="text-sm md:text-base font-bold">{post.likes}</span>
      </button>
      <button className="flex items-center gap-2.5 text-gray-400 hover:text-blue-400 transition-colors group">
        <div className="p-2 rounded-full group-hover:bg-blue-400/10 transition-colors"><MessageCircle size={22} className="md:w-6 md:h-6" /></div>
        <span className="text-sm md:text-base font-bold">{post.comments}</span>
      </button>
      <button className="flex items-center gap-2.5 text-gray-400 hover:text-green-400 transition-colors group ml-auto">
        <div className="p-2 rounded-full group-hover:bg-green-400/10 transition-colors"><Share2 size={22} className="md:w-6 md:h-6" /></div>
      </button>
    </div>
  </div>
);

const MediaModal = ({ src, onClose }) => {
  if (!src) return null;
  return (
    <div className="fixed inset-0 z-[120] bg-black/98 flex items-center justify-center animate-in fade-in duration-300 backdrop-blur-md">
      <button onClick={onClose} className="absolute top-8 right-8 w-12 h-12 bg-white/10 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-white z-10 transition-all hover:bg-white/20 active:scale-90"><X size={28} /></button>
      <img src={src} className="max-w-[95%] max-h-[90%] object-contain animate-in zoom-in-95 duration-300 shadow-[0_30px_100px_rgba(0,0,0,0.8)] rounded-lg" alt="Full screen" />
    </div>
  );
};

const ChatBox = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState(MOCK_CHAT);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);
  const scrollToBottom = () => messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  useEffect(() => { if (isOpen) scrollToBottom(); }, [messages, isOpen, isTyping]);
  const handleSendMessage = () => {
    if (!inputText.trim()) return;
    const userMsg = { sender: 'user', text: inputText.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);
    setTimeout(() => {
      const aiMsg = { sender: 'ai', text: `Cảm ơn bạn đã hỏi về "${inputText.trim()}". Hiện tại mình là phiên bản thử nghiệm nên chỉ có thể tra cứu thông tin cơ bản về sân trường. Bạn cần thông tin gì chi tiết hơn không?` };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[110] flex items-end md:items-center md:justify-center p-0 md:p-6 pointer-events-none">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm pointer-events-auto" onClick={onClose} />
      <div className="relative w-full h-[88vh] md:h-[700px] md:max-w-2xl bg-[#13131a] md:rounded-[2.5rem] rounded-t-[2.5rem] flex flex-col pointer-events-auto overflow-hidden animate-in slide-in-from-bottom border border-white/10 shadow-[0_50px_100px_rgba(0,0,0,0.6)]">
        <div className="p-5 md:p-8 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-purple-900/40 to-cyan-900/20">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-xl"><Sparkles size={24} className="text-white md:w-8 md:h-8" /></div>
            <div>
              <h3 className="font-black text-white text-lg md:text-2xl tracking-tight">AI Campus Assistant</h3>
              <div className="flex items-center gap-2 text-xs md:text-sm text-cyan-400 font-bold"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse"></span>Online</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2.5 text-gray-400 hover:text-white rounded-full bg-white/5 hover:bg-white/10 transition-colors"><X size={24} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-6 scrollbar-hide">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-400`}>
              <div className={`max-w-[85%] md:max-w-[75%] rounded-[1.5rem] md:rounded-[2rem] px-5 py-4 md:px-7 md:py-5 text-[15px] md:text-lg leading-relaxed shadow-xl ${msg.sender === 'user' ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-tr-sm' : 'bg-[#22222a] text-gray-200 border border-white/5 rounded-tl-sm'}`}>
                {msg.text}
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="flex justify-start animate-in fade-in duration-300">
              <div className="bg-[#22222a] text-gray-400 rounded-2xl rounded-tl-sm px-5 py-3 text-sm border border-white/5 flex items-center gap-3">
                <span className="flex gap-1.5"><span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce"></span><span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-150"></span><span className="w-2 h-2 bg-purple-500 rounded-full animate-bounce delay-300"></span></span>
                AI đang xử lý...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        <div className="p-6 md:p-8 bg-[#13131a] border-t border-white/5 pb-10 md:pb-8">
          <div className="relative flex items-center max-w-4xl mx-auto">
            <input type="text" value={inputText} onChange={(e) => setInputText(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Hỏi AI bất kỳ điều gì về Campus..." className="w-full bg-[#22222a] border border-white/10 rounded-full pl-6 pr-16 py-4 md:py-5 text-white md:text-lg placeholder-gray-500 outline-none focus:border-purple-500/50 transition-all shadow-inner focus:ring-2 focus:ring-purple-500/20" />
            <button onClick={handleSendMessage} className="absolute right-2.5 w-11 h-11 md:w-14 md:h-14 bg-gradient-to-r from-purple-500 to-blue-500 hover:brightness-110 text-white rounded-full flex items-center justify-center transition-all shadow-xl active:scale-90"><Send size={20} className="ml-1 md:w-6 md:h-6" /></button>
          </div>
        </div>
      </div>
    </div>
  );
};

const PostPreviewScreen = ({ imageSrc, onBack, onPost }) => {
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');
  return (
    <div className="fixed inset-0 z-[130] bg-[#0f0f0f] flex flex-col items-center animate-in fade-in duration-400">
      <div className="w-full max-w-4xl h-full flex flex-col bg-[#0f0f0f]">
        <div className="w-full p-6 md:p-8 flex items-center gap-6 sticky top-0 z-10 border-b border-white/5 bg-[#0f0f0f]/80 backdrop-blur-md">
          <button onClick={onBack} className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors active:scale-90"><ChevronLeft size={28} /></button>
          <h2 className="text-xl md:text-3xl font-black text-white flex-1 pr-12 text-center tracking-tight">Tạo bài viết mới</h2>
        </div>
        <div className="flex-1 overflow-y-auto px-6 md:px-12 pt-8 pb-40 scrollbar-hide">
          <div className="w-full max-w-2xl mx-auto flex flex-col gap-8">
            <div className="w-full aspect-[4/5] md:aspect-[16/10] rounded-[2.5rem] overflow-hidden shadow-3xl relative border border-white/10">
              <img src={imageSrc} className="w-full h-full object-cover" alt="Captured" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>
              <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10 md:right-10">
                <textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Hãy chia sẻ cảm nghĩ của bạn tại đây..." className="w-full bg-transparent text-white text-lg md:text-2xl placeholder-gray-400/70 outline-none resize-none min-h-[60px] md:min-h-[100px] font-medium leading-relaxed" />
              </div>
            </div>
            <div className="flex items-center justify-between p-6 md:p-8 bg-white/5 rounded-[2rem] border border-white/10 cursor-pointer active:scale-[0.99] transition-all hover:bg-white/[0.08]" onClick={() => setPrivacy(privacy === 'anonymous' ? 'public' : 'anonymous')}>
              <div className="flex flex-col"><span className="text-white font-bold text-lg md:text-xl">Chế độ đăng ẩn danh</span><span className="text-gray-500 text-sm md:text-base font-semibold">Tên và avatar của bạn sẽ được ẩn đi</span></div>
              <div className={`w-14 h-7 md:w-16 md:h-8 rounded-full relative transition-colors duration-400 ${privacy === 'anonymous' ? 'bg-gradient-to-r from-purple-600 to-cyan-500' : 'bg-[#2a2a2a]'}`}><div className={`absolute top-1 left-1 w-5 h-5 md:w-6 md:h-6 bg-white rounded-full transition-transform duration-400 shadow-xl ${privacy === 'anonymous' ? 'translate-x-7 md:translate-x-8' : 'translate-x-0'}`} /></div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-12 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f] to-transparent flex justify-center">
          <button onClick={() => onPost({ content, privacy, imageSrc })} className="w-full max-w-2xl py-4 md:py-6 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 text-white font-black text-lg md:text-2xl shadow-[0_15px_40px_rgba(147,51,234,0.3)] active:scale-[0.98] transition-all hover:brightness-110">Đăng bài ngay</button>
        </div>
      </div>
    </div>
  );
};

const SideDrawer = ({ feedPosts, setSelectedMedia }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className={`fixed right-0 top-0 h-full w-85 md:w-96 lg:w-[450px] bg-zinc-900/40 backdrop-blur-3xl border-l border-white/5 rounded-l-[3rem] md:rounded-l-[4rem] shadow-[-20px_0_60px_rgba(0,0,0,0.6)] z-[100] transition-all duration-700 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`} onMouseEnter={() => setIsOpen(true)} onMouseLeave={() => setIsOpen(false)}>
      <div onClick={() => setIsOpen(!isOpen)} className="absolute -left-12 md:-left-16 top-1/2 -translate-y-1/2 w-12 h-28 md:w-16 md:h-36 bg-zinc-900/40 backdrop-blur-3xl border border-r-0 border-white/10 rounded-l-[2rem] md:rounded-l-[2.5rem] flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-[-10px_0_30px_rgba(0,0,0,0.4)] group">
        <Library size={28} className={`text-purple-400 group-hover:text-purple-300 transition-all duration-300 md:w-9 md:h-9 ${isOpen ? 'scale-110 lg:rotate-12' : ''}`} />
      </div>
      <div className="p-8 md:p-12 pb-4 flex items-center gap-5 md:gap-8">
        <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 shadow-2xl flex items-center justify-center"><Library size={24} className="text-white md:w-8 md:h-8" /></div>
        <div><h2 className="text-xl md:text-3xl font-black text-white tracking-tight">Dòng ký ức</h2><p className="text-xs md:text-base text-gray-400 font-bold">Cộng đồng sinh viên ICTU</p></div>
      </div>
      <div className="flex-1 overflow-y-auto pt-6 space-y-4 md:space-y-8 pr-2 scrollbar-hide px-6 md:px-10">
        {feedPosts.map(post => <StatusCard key={post.id} post={post} onMediaClick={setSelectedMedia} />)}
      </div>
      <div className="p-8 md:p-12 bg-gradient-to-t from-zinc-900/80 to-transparent flex justify-center">
      </div>
    </div>
  );
};

const CameraScreen = ({ onClose, onCapture }) => {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);

  const [facingMode, setFacingMode] = useState("environment"); // sau / trước

  // mở camera
  useEffect(() => {
    const startCamera = async () => {
      try {
        if (streamRef.current) {
          streamRef.current.getTracks().forEach(track => track.stop());
        }

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode },
          audio: false
        });

        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err) {
        console.error(err);
        alert("Không thể mở camera");
        onClose();
      }
    };

    startCamera();

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [facingMode]);

  // chụp ảnh
  const handleCapture = () => {
    const video = videoRef.current;
    const canvas = canvasRef.current;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    ctx.drawImage(video, 0, 0);

    const imageData = canvas.toDataURL("image/jpeg", 0.9);
    onCapture(imageData);
  };

  // xoay camera
  const toggleCamera = () => {
    setFacingMode(prev =>
      prev === "environment" ? "user" : "environment"
    );
  };

  return (
    <div className="fixed inset-0 z-[120] bg-black flex flex-col">

      {/* CAMERA PREVIEW */}
      <video
        ref={videoRef}
        autoPlay
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* TOP BAR */}
      <div className="absolute top-6 left-0 right-0 px-6 flex justify-between items-center z-10 text-white">

        {/* NÚT ĐÓNG */}
        <button
          onClick={onClose}
          className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md"
        >
          <X size={24} />
        </button>

        {/* NÚT XOAY CAMERA */}
        <button
          onClick={toggleCamera}
          className="w-12 h-12 bg-black/40 rounded-full flex items-center justify-center backdrop-blur-md"
        >
          <RefreshCw size={22} />
        </button>
      </div>

      {/* CANVAS ẨN */}
      <canvas ref={canvasRef} className="hidden" />

      {/* NÚT CHỤP */}
      <div className="absolute bottom-10 left-0 right-0 flex justify-center z-10">
        <button
          onClick={handleCapture}
          className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center"
        >
          <div className="w-14 h-14 bg-white rounded-full"></div>
        </button>
      </div>
    </div>
  );
};

export default function App() {
  const [showIntroOverlay, setShowIntroOverlay] = useState(true);
  const [activeHighlightIndex, setActiveHighlightIndex] = useState(0);
  const [checkInFlowState, setCheckInFlowState] = useState('none');
  const [capturedImage, setCapturedImage] = useState(null);
  const [feedPosts, setFeedPosts] = useState(MOCK_POSTS);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState(null);

  const handlePost = (postData) => {
    const newPost = {
      id: Date.now(),
      user: postData.privacy === 'anonymous' ? { name: 'Ẩn danh', avatar: 'https://cdn-icons-png.flaticon.com/512/847/847969.png' } : MOCK_USER,
      time: 'Vừa xong', content: postData.content, image: postData.imageSrc || null, likes: 0, comments: 0
    };
    setFeedPosts([newPost, ...feedPosts]); setCheckInFlowState('none'); setCapturedImage(null);
  };

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] flex flex-col items-center selection:bg-purple-500/30">
      <div className="w-full max-w-screen-2xl min-h-screen relative flex flex-col shadow-2xl md:border-x border-white/5 transition-all duration-500 bg-[#0f0f0f]">
        <div className="flex-1 overflow-y-auto scrollbar-hide pb-32">
          <LocationHeader />
          <div className="max-w-screen-xl mx-auto w-full">
            <HighlightMediaCarousel activeIndex={activeHighlightIndex} onIndexChange={setActiveHighlightIndex} />
            <EventDescription event={MOCK_HIGHLIGHTS[activeHighlightIndex] || MOCK_HIGHLIGHTS[0]} />
          </div>
        </div>

        <div className="fixed bottom-[max(32px,env(safe-area-inset-bottom))] right-6 md:right-12 lg:right-24 z-[90] flex flex-col items-end gap-5 pointer-events-none">
          <button onClick={() => setIsChatOpen(true)} className="w-16 h-16 md:w-20 md:h-20 bg-[#1a1a24] border border-white/10 text-purple-400 rounded-full flex items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] active:scale-90 transition-all duration-300 pointer-events-auto hover:bg-[#252535] hover:text-purple-300 group">
            <Sparkles size={28} className="md:w-10 md:h-10 transition-transform group-hover:rotate-12" />
          </button>
          <button onClick={() => setCheckInFlowState('camera')} className="px-8 py-4 md:px-12 md:py-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black rounded-full flex items-center justify-center gap-3 shadow-[0_20px_60px_rgba(147,51,234,0.3)] hover:scale-105 active:scale-95 transition-all duration-300 pointer-events-auto hover:brightness-110">
            <Plus size={22} strokeWidth={4} /><span className="text-base md:text-2xl">Check in</span>
          </button>
        </div>

        {checkInFlowState === 'camera' && <CameraScreen onClose={() => setCheckInFlowState('none')} onCapture={(img) => { setCapturedImage(img); setCheckInFlowState('preview'); }} />}
        {checkInFlowState === 'preview' && <PostPreviewScreen imageSrc={capturedImage} onBack={() => setCheckInFlowState('camera')} onPost={handlePost} />}

        <ChatBox isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        <MediaModal src={selectedMedia} onClose={() => setSelectedMedia(null)} />

        {checkInFlowState === 'none' && !isChatOpen && !selectedMedia && <SideDrawer feedPosts={feedPosts} setSelectedMedia={setSelectedMedia} />}
        {showIntroOverlay && <IntroScreen onEnter={() => setShowIntroOverlay(false)} />}
      </div>
    </div>
  );
}
