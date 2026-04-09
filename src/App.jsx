import React, { useState, useEffect, useRef } from 'react';
import {
  MapPin, MessageCircle, Plus, Send, X, Image as ImageIcon, Heart, Share2,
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
      {/* Background Video */}
      <video
        autoPlay
        muted={isMuted}
        playsInline
        onEnded={() => onEnter()}
        className="absolute inset-0 w-full h-full object-cover"
        src={introVideo}
      />
      
      {/* Subtle Gradient Overlay for Content Contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />

      {/* Volume Toggle - Top Left */}
      <div className="absolute top-8 left-6 z-20">
        <button 
          onClick={() => setIsMuted(!isMuted)}
          className="w-12 h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-full flex items-center justify-center text-white active:scale-90 transition-all shadow-xl hover:bg-white/20"
        >
          {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
        </button>
      </div>

      {/* Button Layer - Pushed to Bottom */}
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
  <header className="relative w-full h-[240px] shrink-0 sticky top-0 z-30">
    <img src={MOCK_LOCATION.cover} alt="Cover" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f]/60 to-transparent"></div>
    <div className="absolute top-0 w-full p-4 flex justify-between items-center z-10">
      <div className="w-11 h-11 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center p-1.5 shadow-lg border border-white/10 active:scale-105 transition-transform cursor-pointer">
        <img src="https://cdn.haitrieu.com/wp-content/uploads/2022/11/Logo-ICTU.png" alt="ICTU Logo" className="w-full h-full object-contain brightness-110 drop-shadow-md" />
      </div>
      <div className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white/90 overflow-hidden border border-white/10">
        <img src={MOCK_USER.avatar} alt="User" className="w-full h-full object-cover" />
      </div>
    </div>
    <div className="absolute bottom-0 left-0 w-full p-5 flex items-end justify-between">
      <div className="space-y-1">
        <div className="flex items-center gap-2 text-purple-400 text-xs font-semibold tracking-wider uppercase mb-1">
          <MapPin size={12} />
          <span>Đang check-in tại</span>
        </div>
        <h2 className="text-2xl font-bold text-white tracking-tight">{MOCK_LOCATION.name}</h2>
        <div className="flex items-center gap-4 text-sm text-gray-300">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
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
    <div className="w-full pt-6 pb-2">
      <div ref={containerRef} onScroll={handleScroll} className="flex items-center gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide px-4">
        <div className="shrink-0 w-[10vw] max-w-[40px]" />
        {MOCK_HIGHLIGHTS.map((item, index) => {
          const isActive = index === activeIndex;
          return (
            <div key={item.id} data-index={index} className={`relative shrink-0 snap-center rounded-2xl overflow-hidden transition-all duration-300 ease-out cursor-pointer ${isActive ? 'w-[70%] h-[200px] scale-100 opacity-100 shadow-[0_8px_30px_rgba(0,0,0,0.6)] border border-white/10' : 'w-[45%] h-[160px] scale-90 opacity-60 border border-[#2a2a2a]'}`} onClick={() => {
              const container = containerRef.current;
              const child = container.querySelector(`[data-index="${index}"]`);
              if (container && child) container.scrollTo({ left: child.offsetLeft - container.clientWidth / 2 + child.offsetWidth / 2, behavior: 'smooth' });
            }}>
              <img src={item.image} className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]" alt={item.caption} />
              <div className={`absolute inset-0 bg-gradient-to-t from-[#0f0f0f]/95 via-black/30 to-transparent transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-40'}`}></div>
              <div className={`absolute bottom-4 left-4 right-4 transition-all duration-300 ${isActive ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-1'}`}>
                <p className="text-white text-[13px] font-semibold truncate drop-shadow-md">{item.caption}</p>
              </div>
            </div>
          );
        })}
        <div className="shrink-0 w-[10vw] max-w-[40px]" />
      </div>
    </div>
  );
};

const EventDescription = ({ event }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  useEffect(() => setIsExpanded(false), [event.id]);
  return (
    <div className="px-10 mt-4 mb-3 relative z-10 animate-in fade-in duration-300">
      <div className={`relative overflow-hidden transition-all duration-500 ease-in-out ${isExpanded ? 'max-h-[1000px]' : 'max-h-[4.5rem]'}`}>
        <p className={`text-gray-400 text-sm leading-relaxed transition-opacity duration-300 ${isExpanded ? 'opacity-100' : 'line-clamp-3'}`}>{event.description}</p>
        {!isExpanded && <div className="absolute bottom-0 left-0 right-0 h-6 bg-gradient-to-t from-[#0f0f0f] to-transparent pointer-events-none" />}
      </div>
      <button onClick={() => setIsExpanded(!isExpanded)} className="mt-2 text-purple-400 font-semibold text-[14px] hover:text-purple-300 active:scale-95 transition-all outline-none py-1">{isExpanded ? 'Thu gọn' : 'Xem thêm'}</button>
    </div>
  );
};

const StatusCard = ({ post, onMediaClick }) => (
  <div className="bg-[#1a1a1a] p-5 rounded-3xl mx-4 mb-4 shadow-xl border border-white/[0.04]">
    <div className="flex items-center gap-3 mb-3">
      <img src={post.user.avatar} className="w-10 h-10 rounded-full object-cover border border-white/10 shrink-0" alt="Avatar" />
      <div className="flex flex-col">
        <span className="font-semibold text-gray-100 text-[15px]">{post.user.name}</span>
        <span className="text-xs text-gray-500 font-medium">{post.time}</span>
      </div>
    </div>
    <p className="text-[15px] leading-relaxed text-gray-300 mb-4">{post.content}</p>
    {post.image && (
      <div className="w-full rounded-2xl overflow-hidden mb-4 relative cursor-pointer active:scale-[0.98] transition-transform shadow-md" onClick={() => onMediaClick(post.image)}>
        <img src={post.image} className="w-full object-cover max-h-[300px]" alt="Post image" loading="lazy" />
      </div>
    )}
    <div className="flex items-center gap-6 pt-1">
      <button className="flex items-center gap-2 text-gray-400 hover:text-pink-500 transition-colors group">
        <div className="p-1.5 rounded-full group-hover:bg-pink-500/10 transition-colors"><Heart size={20} className="group-hover:fill-pink-500" /></div>
        <span className="text-sm font-medium">{post.likes}</span>
      </button>
      <button className="flex items-center gap-2 text-gray-400 hover:text-blue-400 transition-colors group">
        <div className="p-1.5 rounded-full group-hover:bg-blue-400/10 transition-colors"><MessageCircle size={20} /></div>
        <span className="text-sm font-medium">{post.comments}</span>
      </button>
      <button className="flex items-center gap-2 text-gray-400 hover:text-green-400 transition-colors group ml-auto">
        <div className="p-1.5 rounded-full group-hover:bg-green-400/10 transition-colors"><Share2 size={20} /></div>
      </button>
    </div>
  </div>
);

const MediaModal = ({ src, onClose }) => {
  if (!src) return null;
  return (
    <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center animate-in fade-in duration-200">
      <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center text-white z-10"><X size={24} /></button>
      <img src={src} className="max-w-full max-h-full object-contain animate-in zoom-in-95 duration-200" alt="Full screen" />
    </div>
  );
};

const ChatBox = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState(MOCK_CHAT);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg = { sender: 'user', text: inputText.trim() };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMsg = {
        sender: 'ai',
        text: `Cảm ơn bạn đã hỏi về "${inputText.trim()}". Hiện tại mình là phiên bản thử nghiệm nên chỉ có thể tra cứu thông tin cơ bản về sân trường. Bạn cần thông tin gì chi tiết hơn không?`
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center sm:justify-center p-0 md:p-4 pointer-events-none">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto sm:rounded-3xl" onClick={onClose} />
      <div className="relative w-full h-[85vh] sm:h-[600px] sm:max-w-md bg-[#13131a] sm:rounded-3xl rounded-t-3xl flex flex-col pointer-events-auto overflow-hidden animate-in slide-in-from-bottom border border-white/10 shadow-2xl">
        <div className="p-4 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-purple-900/40 to-cyan-900/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 flex items-center justify-center shadow-lg"><Sparkles size={20} className="text-white" /></div>
            <div>
              <h3 className="font-bold text-white text-[15px]">AI Campus Assistant</h3>
              <div className="flex items-center gap-1.5 text-xs text-cyan-400"><span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>Online</div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-gray-400 hover:text-white rounded-full bg-white/5">
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
              <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-[15px] leading-relaxed shadow-md ${msg.sender === 'user'
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-tr-sm'
                : 'bg-[#22222a] text-gray-200 border border-white/5 rounded-tl-sm'
                }`}>
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start animate-in fade-in duration-300">
              <div className="bg-[#22222a] text-gray-400 rounded-2xl rounded-tl-sm px-4 py-2 text-[13px] border border-white/5 flex items-center gap-2">
                <span className="flex gap-1">
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                  <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-300"></span>
                </span>
                AI đang gõ...
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 bg-[#13131a] border-t border-white/5 pb-8 sm:pb-4">
          <div className="relative flex items-center">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Hỏi AI về địa điểm này..."
              className="w-full bg-[#22222a] border border-white/10 rounded-full pl-5 pr-12 py-3.5 text-white placeholder-gray-500 outline-none focus:border-purple-500/50 transition-colors"
            />
            <button
              onClick={handleSendMessage}
              className="absolute right-2 w-9 h-9 bg-purple-500 hover:bg-purple-600 text-white rounded-full flex items-center justify-center transition-colors shadow-lg active:scale-90"
            >
              <Send size={16} className="ml-0.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const CameraScreen = ({ onClose, onCapture }) => {
  const [isFlashing, setIsFlashing] = useState(false);
  const handleCapture = () => {
    setIsFlashing(true);
    setTimeout(() => {
      setIsFlashing(false);
      onCapture('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80');
    }, 150);
  };
  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-between animate-in slide-in-from-bottom-full duration-300">
      <img src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" className="absolute inset-0 w-full h-full object-cover opacity-60" alt="camera preview" />
      <div className="absolute inset-0 bg-black/20 pointer-events-none"></div>
      {isFlashing && <div className="absolute inset-0 bg-white z-[60] animate-out fade-out duration-300 pointer-events-none"></div>}
      <div className="w-full relative z-10 p-6 flex justify-start">
        <button onClick={onClose} className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white"><X size={24} /></button>
      </div>
      <div className="relative z-10 flex-1 w-full max-w-sm mx-auto flex items-center justify-center pointer-events-none"><div className="w-64 h-64 border-2 border-white/20 rounded-[40px]"></div></div>
      <div className="w-full relative z-10 pb-12 pt-6 flex justify-center items-center bg-gradient-to-t from-black via-black/80 to-transparent">
        <div className="w-[84px] h-[84px] rounded-full border-[4px] border-white flex items-center justify-center p-1 cursor-pointer active:scale-95 transition-transform" onClick={handleCapture}><div className="w-full h-full bg-white rounded-full"></div></div>
      </div>
    </div>
  );
};

const AnonymousToggle = ({ isAnonymous, onToggle }) => (
  <div className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/10 cursor-pointer active:scale-[0.98] transition-all" onClick={() => onToggle(!isAnonymous)}>
    <div className="flex flex-col"><span className="text-white font-semibold text-[15px]">Đăng ẩn danh</span><span className="text-gray-500 text-xs">Ẩn tên và avatar của bạn khỏi mọi người</span></div>
    <div className={`w-12 h-6 rounded-full relative transition-colors duration-300 ${isAnonymous ? 'bg-gradient-to-r from-purple-600 to-cyan-500' : 'bg-[#2a2a2a]'}`}><div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-md ${isAnonymous ? 'translate-x-6' : 'translate-x-0'}`} /></div>
  </div>
);

const PostPreviewScreen = ({ imageSrc, onBack, onPost }) => {
  const [content, setContent] = useState('');
  const [privacy, setPrivacy] = useState('public');
  return (
    <div className="fixed inset-0 z-50 bg-[#0f0f0f] flex flex-col animate-in fade-in duration-300 max-w-md mx-auto">
      <div className="w-full p-6 flex items-center gap-4 bg-[#0f0f0f] sticky top-0 z-10 border-b border-white/5">
        <button onClick={onBack} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"><ChevronLeft size={24} /></button>
        <h2 className="text-lg font-semibold text-white flex-1 pr-10 text-center">Check In</h2>
      </div>
      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-32">
        <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden mb-6 shadow-2xl relative">
          <img src={imageSrc} className="w-full h-full object-cover" alt="Captured" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>
          <div className="absolute bottom-4 left-4 right-4"><textarea value={content} onChange={(e) => setContent(e.target.value)} placeholder="Bạn đang nghĩ gì tại đây?" className="w-full bg-transparent text-white text-lg placeholder-gray-300/80 outline-none resize-none min-h-[40px]" /></div>
        </div>
        <div className="mt-2 space-y-4"><AnonymousToggle isAnonymous={privacy === 'anonymous'} onToggle={(val) => setPrivacy(val ? 'anonymous' : 'public')} /></div>
      </div>
      <div className="absolute bottom-0 left-0 w-full p-6 bg-gradient-to-t from-[#0f0f0f] via-[#0f0f0f] to-transparent">
        <button onClick={() => onPost({ content, privacy, imageSrc })} className="w-full py-4 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold text-[17px] shadow-[0_4_20px_rgba(168,85,247,0.4)] active:scale-95 transition-transform">Đăng</button>
      </div>
    </div>
  );
};

const SideDrawer = ({ feedPosts, setSelectedMedia }) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      className={`fixed right-0 top-0 h-full w-80 md:w-96 bg-zinc-900/60 backdrop-blur-xl border-l border-white/5 rounded-l-[3rem] shadow-[-20px_0_60px_rgba(0,0,0,0.5)] z-[60] transition-transform duration-700 ease-in-out flex flex-col ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div onClick={() => setIsOpen(!isOpen)} className="absolute -left-10 top-1/2 -translate-y-1/2 w-10 h-24 bg-zinc-900/60 backdrop-blur-md border border-r-0 border-white/10 rounded-l-xl flex items-center justify-center cursor-pointer active:scale-95 transition-all shadow-[-10px_0_20px_rgba(0,0,0,0.3)] group">
        <Library size={24} className={`text-purple-400 group-hover:text-purple-300 transition-all duration-300 ${isOpen ? 'scale-110' : ''}`} />
      </div>
      <div className="p-8 pb-4 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-cyan-500 shadow-lg flex items-center justify-center">
          <Library size={20} className="text-white" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-white tracking-tight">Memories</h2>
          <p className="text-xs text-gray-400">Sân trường KHTN</p>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto pt-4 space-y-4 pr-2 scrollbar-hide px-4">
        {feedPosts.map(post => (
          <StatusCard key={post.id} post={post} onMediaClick={setSelectedMedia} />
        ))}
      </div>
      <div className="p-6 bg-gradient-to-t from-zinc-900/80 to-transparent">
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
      time: 'Vừa xong',
      content: postData.content,
      image: postData.imageSrc || null,
      likes: 0,
      comments: 0
    };
    setFeedPosts([newPost, ...feedPosts]);
    setCheckInFlowState('none');
    setCapturedImage(null);
  };

  return (
    <div className="w-full min-h-screen bg-[#0f0f0f] mx-auto max-w-md relative flex flex-col shadow-2xl sm:border-x sm:border-white/10 sm:overflow-hidden">
      <div className="flex-1 overflow-y-auto scrollbar-hide pb-24">
        <LocationHeader />
        <HighlightMediaCarousel activeIndex={activeHighlightIndex} onIndexChange={setActiveHighlightIndex} />
        <EventDescription event={MOCK_HIGHLIGHTS[activeHighlightIndex] || MOCK_HIGHLIGHTS[0]} />
      </div>

      <div className="fixed bottom-[max(24px,env(safe-area-inset-bottom))] right-6 z-40 flex flex-col items-end gap-3 pointer-events-none">
        <button onClick={() => setIsChatOpen(true)} className="w-14 h-14 bg-[#1a1a24] border border-white/10 text-purple-400 rounded-full flex items-center justify-center shadow-xl active:scale-95 transition-all duration-200 pointer-events-auto">
          <Sparkles size={24} />
        </button>
        <button onClick={() => setCheckInFlowState('camera')} className="px-6 py-3 bg-gradient-to-r from-purple-600 to-cyan-500 text-white font-bold rounded-full flex items-center justify-center gap-2 shadow-[0_8px_30px_rgba(168,85,247,0.3)] hover:scale-105 active:scale-95 transition-all duration-200 pointer-events-auto">
          <Plus size={18} strokeWidth={3} /><span className="text-[15px]">Check in</span>
        </button>
      </div>

      {checkInFlowState === 'camera' && <CameraScreen onClose={() => setCheckInFlowState('none')} onCapture={(img) => { setCapturedImage(img); setCheckInFlowState('preview'); }} />}
      {checkInFlowState === 'preview' && <PostPreviewScreen imageSrc={capturedImage} onBack={() => setCheckInFlowState('camera')} onPost={handlePost} />}

      <ChatBox isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      <MediaModal src={selectedMedia} onClose={() => setSelectedMedia(null)} />

      {checkInFlowState === 'none' && !isChatOpen && !selectedMedia && (
        <SideDrawer feedPosts={feedPosts} setSelectedMedia={setSelectedMedia} />
      )}

      {/* Intro Overlay - Fixed on top of Home */}
      {showIntroOverlay && (
        <IntroScreen onEnter={() => setShowIntroOverlay(false)} />
      )}
    </div>
  );
}
