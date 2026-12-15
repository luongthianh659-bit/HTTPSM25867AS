// Danh sách phát: mỗi danh sách có tên + các phim (link video + ảnh bìa).
// - Thêm phim:          thêm một khối { title, link, cover } vào "movies" của danh sách.
// - Thêm danh sách mới: thêm một khối { name, movies: [ ... ] } vào mảng PLAYLISTS.
// Nhớ dấu phẩy giữa các khối. Trang tự tạo ô và tiêu đề tương ứng.
// - Phim THEO TẬP:      thay "link" bằng "episodes" (danh sách link, tập đầu tiên viết trước). Bấm vào phim sẽ mở
//                       màn hình tập: các ô đánh số 1 2 3 4... theo thứ tự trong danh sách; bấm một ô = tải tập đó.
//     {
//       title: "Tên phim bộ",
//       cover: "https://...jpg",
//       episodes: [
//         "https://.../tap1.m3u8",
//         "https://.../tap2.m3u8",
//         { link: "https://.../tap3.m3u8", title: "Tập 3 - tên riêng (không bắt buộc)" }
//       ]
//     }
window.PLAYLISTS = [
  {
    name: "phim hoạt hình",
    movies: [
      {
        title: "Video Flow lạc trôi",
        link:  "https://www.bilibili.tv/vi/video/4795077277390848?bstar_from=bstar-web.homepage.recommend.all",
        cover: "https://cdn2.tuoitre.vn/471584752817336320/2025/3/8/48062250210926114562389572513957231361127972n-17414036866401649861784.jpg"
	 },
	  {
	    title: "video mèo mập 10 mạng",
		link: "https://www.bilibili.tv/en/video/4795275456157184?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://c8.alamy.com/comp/2Y764B9/10-lives-2024-directed-by-mark-koetsier-and-christopher-jenkins-credit-gfm-animation-netflix-animation-album-2Y764B9.jpg"
	 },
	  {
	    title: "thần long",
		link: "https://www.bilibili.tv/vi/video/4787314292430336?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://cinematone.info/public/poster_003/210513092432_wish_dragon_hFyZs.jpg"
	  },
	   {
	    title: "Mèo Béo Siêu Đẳng (Lồng Tiếng)",
		link: "https://www.bilibili.tv/vi/video/4792345287069696?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/cm4G0QANou7VHutQ0kYWctsU3el.jpg"
	  },
	   {
	    title: "chú khủng long xanh lè",
	    link: "https://www.bilibili.tv/vi/video/4798428627474432?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://phimimg.com/upload/vod/20231021-1/9563f95f994e0d33d8b003346f274557.jpg"
	  },
	   {
	    title: "2 chú mèo siêu quậy",
	    link: "https://www.bilibili.tv/vi/video/2048508781?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/fAvj8zE6imJRQDXSoAAnQbWdMmU.jpg"
	  },
	   {
	    title: "Biệt Đội Cánh Cụt Vùng Madagascar",
	    link: "https://www.bilibili.tv/vi/video/2048962086?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/lWCkkIEXvchpiOGFJe1YsHPb9Ts.jpg"
	  },
	   {
	    title: "Hổ Cánh Cụt Và Biệt Đội Rừng Xanh 2",
		link: "https://www.bilibili.tv/vi/video/4798951262788608?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://phimimg.com/upload/vod/20250527-1/6711988320dce1f643eb90443a4ef499.jpg"
	  },
	   {
        title: "RIO 1",
        link:  "https://www.bilibili.tv/en/video/4799290147347456?bstar_from=bstar-web.homepage.recommend.all",
        cover: "https://lasttimeisawdotcom.wordpress.com/wp-content/uploads/2011/04/rio_25e525a5258725e925b925a625e52598258925e525b925b425e5258d258e25282011252922.jpg?w=800"
      },
	  {
        title: "RIO 2",
        link:  "https://www.bilibili.tv/en/video/2046182708?bstar_from=bstar-web.homepage.recommend.all",
        cover: "https://m.media-amazon.com/images/M/MV5BMTgzMDczMDYzNl5BMl5BanBnXkFtZTgwMzk2MDIwMTE@._V1_FMjpg_UX1000_.jpg",
	  },
	  {
	    title: "Đẳng Cấp Thú Cưng 1",
	    link: "https://www.bilibili.tv/vi/video/4787315997022720?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/ht4Xk1go0LijfsE6ZJ3IaDjvStj.jpg"
	   },
	   {
	    title: "Đẳng Cấp Thú Cưng 2",
	    link: "https://www.bilibili.tv/vi/video/4787316692359680?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/D6DdrHkSDTLXaxc7EsukUPm3WU.jpg"
	   },
	    {
	    title: "nhóc trùm 1",
		link: "https://b.cdnx1.tech/playlists/vs_19841/clean.m3u8?v=1789486514",
		cover: "https://image.tmdb.org/t/p/original/iUB1KXUsaZi1l7v9OK4AZKC29Tz.jpg",
		embed: true
	   },
	    {
	     title: "nhóc trùm 2",
		 link: "https://b.cdnx1.tech/playlists/vs_109521/clean.m3u8?v=1789840265",
		 cover: "https://image.tmdb.org/t/p/original/vZbhUmUZ386bhApZ552SCocTqXJ.jpg",
		 embed: true 
	   },
		{	  
		title: "Kẻ cắp Mặt Trăng 1",
		link: "https://www.bilibili.tv/vi/video/2001682952?bstar_from=bstar-web.homepage.recommend.all",
		cover: "http://www.impawards.com/2010/posters/despicable_me_ver11.jpg"
	   },
	    {
        title: "Kẻ cắp Mặt Trăng 2",
	    link: "https://www.bilibili.tv/vi/video/2045988877?bstar_from=bstar-web.homepage.recommend.all",
		cover: "http://www.impawards.com/2010/posters/despicable_me_ver8.jpg"
       },
	    {
	    title: "Kẻ cắp Mặt Trăng 3",
		link: "https://www.bilibili.tv/vi/video/2009755442?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/kVfJLQam4Bpi2kTp7kSetedviIP.jpg"
	  },
	   {
	    title: "Kẻ cắp Mặt Trăng 4",
	    link: "https://www.bilibili.tv/vi/video/4800262889937920?bstar_from=bstar-web.homepage.recommend.all",
	    cover: "https://image.tmdb.org/t/p/original/lYr8DyAz9HeQX4ZFOhYWEYwKe2h.jpg"
	  },
	   {
	    title: "Minecraft",
		link: "https://b.cdnx1.tech/playlists/vs_235462/clean.m3u8?v=1789973319",
	    cover: "https://image.tmdb.org/t/p/original/wRrGBv4uNofBVyShxfS0iugbcm8.jpg",
		embed: true
	  },
	   {
	    title: "bí đau luyện rồng",
		link: "https://b.cdnx1.tech/playlists/vs_230127/clean.m3u8?v=1789966341",
	    cover: "https://image.tmdb.org/t/p/original/cLq0IEiC7vvb013UbsCLhS5puX.jpg",
		embed: true
	  },
	   {
	    title: "Cô Bé Chiến Binh",
	    link: "https://b.cdnx1.tech/playlists/vs_136427/clean.m3u8?v=1790058807",
		cover: "https://image.tmdb.org/t/p/original/tpZdjnoJ6Z3NsSxI6HjAIggrcEv.jpg",
		embed: true
	   },
	    {
	    title: "Quái Vật Nhỏ Núi Lãng Lãng (Tiểu Yêu Quái Núi Lãng Lãng)",
		link: "https://b.cdnx1.tech/playlists/vs_65161/clean.m3u8?v=1789685218",
	    cover: "https://image.tmdb.org/t/p/original/5Xtwoju2GOlgXRkEtPO2BA5WNTw.jpg",
		embed: true
	   },
		{
		 title: "chú chuột đầu bếp",
		 link: "https://s5.phim1280.tv/20250327/8Y3G878n/3000kb/hls/index.m3u8",
		 cover: "https://image.tmdb.org/t/p/original/rkrU5jFUJ02NAxoU2GVdWsd1Hh6.jpg",
		 embed: true
	    },
		 {
		  title: "Tuyệt Chủng", 
		  link: "https://b.cdnx1.tech/playlists/vs_194453/clean.m3u8?v=1789900820",
		  cover: "https://image.tmdb.org/t/p/original/tkLzhBdYkGAzEwoD5S9qepucGxB.jpg",
		  embed: true
		},
		 {
		  title: "Huyền Thoại La Tiểu Hắc ", 
		  link: "https://www.bilibili.tv/vi/video/4799335109892608?bstar_from=bstar-web.homepage.recommend.all",
		  cover: "https://media.themoviedb.org/t/p/w440_and_h660_face/mp1SBefLi5ZAcLq70jg1j3nDmM1.jpg"
		},
		 {
		  title: "STORKS", 
		  link: "https://auraflixproxy.auraflix.vip/api/nguonc/m3u8?url=https%3A%2F%2Fembed2.streamc.xyz%2Fembed.php%3Fhash%3D62f706d3e2ec97f88a4f85d08911cc7a",
		  cover: "https://image.tmdb.org/t/p/original/UeS7i1w5C3As8obe1w8UNcSFT9.jpg",
		  embed: true
		},
		 {
		  title: "người đẹp tóc mây", 
		  link: "https://b.cdnx1.tech/playlists/vs_70769/clean.m3u8?v=1789666099",
		  cover: "https://image.tmdb.org/t/p/original/xrHDuxSpy1KXwwomsQwuTpqn929.jpg",
		  embed: true 
		 },
		  {
		   title: "Vươn tới cung trăng", 
		   link: "https://s2.phim1280.tv/20230908/qFbAmUNg/2000kb/hls/index.m3u8",
		   cover: "https://image.tmdb.org/t/p/original/lG0TF0wj1n9p9CPy5xlIUIkF56a.jpg",
		   embed: true
		  },
		   {
	        title: "Cô bé Ponyo", 
		    link: "https://b.cdnx1.tech/playlists/vs_57462/clean.m3u8?v=1789649738",
		    cover: "https://image.tmdb.org/t/p/original/lOKW7Z6HkY2iVNq5kTvAIlhOWN1.jpg",
		    embed: true
		   },
		    {
			 title: "bột biểu", 
		     link: "https://s6.kkphimplayer6.com/20260410/gM6nw9Wc/3500kb/hls/index.m3u8",
		     cover: "https://image.tmdb.org/t/p/original/e500bc4RlVRHCGnFq6B66hvt0kP.jpg",
		     embed: true
		  
		
      }
    ]
  },
  {
    name: "Draemon MOVIE",
    movies: [
      {
        title: "Video 40",
        link:  "https://www.bilibili.tv/vi/video/2045478030?bstar_from=bstar-web.homepage.recommend.all",
        cover: "https://cdn.myanimelist.net/images/anime/1358/104464l.webp"
      },
	  {
        title: "Video 34",
        link:  "https://www.bilibili.tv/vi/video/4792492893016576?bstar_from=bstar-web.homepage.recommend.all",
        cover: "https://cdn.elle.vn/t2Msi8k-FAWGSIwoy2HAbkz2u6UWe9ZCULwVMhPrnp8/rs:fit:1024:0/sharpen:0.5/quality:82/2024/04/15/582034/poster-phim-dien-anh-doraemon-43-scaled.jpg@webp"
	  },
	  {
	    title: "Video 30",
		link: "https://www.bilibili.tv/vi/video/4800726506805760?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://bizweb.dktcdn.net/thumb/1024x1024/100/576/749/products/2cf02882-896e-4ad7-8f45-51c2e6ff77e8.jpg?v=1772442412947"
	  },
	  {
	    title: "Video 32",
		link: "https://www.bilibili.tv/en/video/4799912321227264?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://i.pinimg.com/736x/24/f9/3d/24f93d25dabb354fbb2029a7bc2963e0.jpg"
	   },
	  {
	    title: "video 38",
		link: "https://www.bilibili.tv/en/video/2043241304?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://i.pinimg.com/564x/de/c2/7e/dec27e07bfc24e8896702bd5126999b5.jpg"
	  },
	  {
	    title: "video 44",
		link: "https://www.bilibili.tv/en/video/4801271598553600?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://m.media-amazon.com/images/M/MV5BMTAwMDllODMtMmIxNC00OGQ2LTg2YjgtNDRkNTRlMjc2OGM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
	 },
	  {
	    title: "video 45",
		link: "https://www.bilibili.tv/en/video/4800927214607360?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://cdn.elle.vn/i1W44N-umK2WXGWzBbv9CT-WNrX8BYe2sGSKOmAIoJM/rs:fit:1024:0/sharpen:0.5/quality:82/2026/04/15/Doraemon-Nobita-va-lau-dai-duoi-day-bien-Poster-ELLE.jpg@webp"
	 },
	  {
	    title: "video 27",
		link: "https://www.bilibili.tv/en/video/4789767404782592?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://m.media-amazon.com/images/M/MV5BNDM2ZjM4MDMtNmM4NS00MTA5LWJkZTMtMzYyOGI1Nzc1NmRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg"
	 },
	  {
	    title: "video 39",
		link: "https://b.cdnx1.tech/playlists/vs_120520/clean.m3u8?v=1789858654",
		cover: "https://i.pinimg.com/736x/22/d9/89/22d989f9decd478a5fac745e13bdd30c.jpg"
	 },
	  {
	    title: "video 22",
		link: "https://www.bilibili.tv/en/video/2045525966?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://image.tmdb.org/t/p/original/g9YgnnbSLoeF0em5SWeEcrEYFVX.jpg"
	 },
	  {
	    title: "video 24",
		link: "https://www.bilibili.tv/en/video/4798373627959296?bstar_from=bstar-web.homepage.recommend.all",
		cover: "https://cdn.myanimelist.net/images/anime/1608/133751l.jpg"   
       
			   }
			  ]
		     },
	        {		
				name: "Anime tiếng Việt & Vietsub",
				movies:[
				  {
                    title: "Thương Lan Quyết (Bản Hoạt Hình) (Phần 1)",
                    cover: "https://image.tmdb.org/t/p/original/uhCIj0iesocqokUK3YZGphIfG1A.jpg",
					embed: true,
                    episodes: [
                     "https://b.cdnx1.tech/playlists/vs_119511/clean.m3u8?v=1789856748",//1
                     "https://b.cdnx1.tech/playlists/vs_119512/clean.m3u8?v=1789856838",//2
					 "https://b.cdnx1.tech/playlists/vs_119514/clean.m3u8?v=1789856875",//3
					 "https://b.cdnx1.tech/playlists/vs_119516/clean.m3u8?v=1789856976",//4
					 "https://b.cdnx1.tech/playlists/vs_119517/clean.m3u8?v=1789856969",//5
					 "https://b.cdnx1.tech/playlists/vs_119519/clean.m3u8?v=1789856992",//6
					 "https://b.cdnx1.tech/playlists/vs_119521/clean.m3u8?v=1789857649",//7
					 "https://b.cdnx1.tech/playlists/vs_119523/clean.m3u8?v=1789857029",//8
					 "https://b.cdnx1.tech/playlists/vs_119525/clean.m3u8?v=1789856676",//9
					 "https://b.cdnx1.tech/playlists/vs_119527/clean.m3u8?v=1789856706",//10
					 "https://b.cdnx1.tech/playlists/vs_119530/clean.m3u8?v=1789856790",//11
					 "https://b.cdnx1.tech/playlists/vs_119532/clean.m3u8?v=1789856846",//12
					 "https://b.cdnx1.tech/playlists/vs_119533/clean.m3u8?v=1789856932",//13
					 "https://b.cdnx1.tech/playlists/vs_119534/clean.m3u8?v=1789856935",//14
					 "https://b.cdnx1.tech/playlists/vs_119537/clean.m3u8?v=1789856943",//15
					 "https://b.cdnx1.tech/playlists/vs_119539/clean.m3u8?v=1789856971",//16
					 "https://b.cdnx1.tech/playlists/vs_119540/clean.m3u8?v=1789856979",//17
					 "https://b.cdnx1.tech/playlists/vs_119543/clean.m3u8?v=1789857031",//18
					 "https://b.cdnx1.tech/playlists/vs_119545/clean.m3u8?v=1789856693",//19
					 "https://b.cdnx1.tech/playlists/vs_119547/clean.m3u8?v=1789856700",//20
					 "https://b.cdnx1.tech/playlists/vs_119548/clean.m3u8?v=1789856719",//21
					 "https://b.cdnx1.tech/playlists/vs_119550/clean.m3u8?v=1789856818",//22
					 "https://b.cdnx1.tech/playlists/vs_119552/clean.m3u8?v=1789856936",//23
					 "https://b.cdnx1.tech/playlists/vs_119553/clean.m3u8?v=1789856890"//24
				   ]
				},
				 {
				    title: "Kubo Không Để Tôi Vô Hình",
                    cover: "https://image.tmdb.org/t/p/original/kQBRkfuByQVww9R51SeGsgDOIat.jpg",
					embed: true,
                    episodes: [
					 "https://b.cdnx1.tech/playlists/vs_180428/clean.m3u8?v=1790126692",//1
					 "https://b.cdnx1.tech/playlists/vs_180429/clean.m3u8?v=1790126741",//2
					 "https://b.cdnx1.tech/playlists/vs_180430/clean.m3u8?v=1790126786",//3
					 "https://b.cdnx1.tech/playlists/vs_180431/clean.m3u8?v=1790126803",//4
					 "https://b.cdnx1.tech/playlists/vs_180432/clean.m3u8?v=1790126820",//5
					 "https://b.cdnx1.tech/playlists/vs_180433/clean.m3u8?v=1790126864",//6
					 "https://b.cdnx1.tech/playlists/vs_180434/clean.m3u8?v=1790126892",//7
					 "https://b.cdnx1.tech/playlists/vs_180435/clean.m3u8?v=1789906585",//8
					 "https://b.cdnx1.tech/playlists/vs_180436/clean.m3u8?v=1790126929",//9
					 "https://b.cdnx1.tech/playlists/vs_180437/clean.m3u8?v=1790126960",//10
					 "https://b.cdnx1.tech/playlists/vs_180438/clean.m3u8?v=1790127014",//11
					 "https://b.cdnx1.tech/playlists/vs_180439/clean.m3u8?v=1790127026"//12
					 ]
				 },
				  {
					title: "Kotaro sống một mình",
                    cover: "https://m.media-amazon.com/images/M/MV5BOWViYWUzNWQtZjQ0OC00MjU5LTg1YjAtZjI0OGYxMmI4OTAyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg",
					embed: true,
                    episodes: [	
					"https://b.cdnx1.tech/playlists/vs_107770/clean.m3u8?v=1789836756",//1
					"https://b.cdnx1.tech/playlists/vs_107774/clean.m3u8?v=1789836840",//2
					"https://b.cdnx1.tech/playlists/vs_107777/clean.m3u8?v=1789836941",//3
					"https://b.cdnx1.tech/playlists/vs_107781/clean.m3u8?v=1789837047",//4
					"https://b.cdnx1.tech/playlists/vs_107784/clean.m3u8?v=1789836513",//5
					"https://b.cdnx1.tech/playlists/vs_107787/clean.m3u8?v=1789836622",//6
				    "https://b.cdnx1.tech/playlists/vs_107790/clean.m3u8?v=1789836759",//7
					"https://b.cdnx1.tech/playlists/vs_107794/clean.m3u8?v=1789836870",//8
					"https://b.cdnx1.tech/playlists/vs_107796/clean.m3u8?v=1789836944",//9
					"https://b.cdnx1.tech/playlists/vs_107798/clean.m3u8?v=1789837022"//10	
					]
				 },
				  {
					title: "mèo béo :)) ",
                    cover: "https://media.themoviedb.org/t/p/w440_and_h660_face/7J32cHY4oXmvtizpipXPlO29Dhx.jpg",
					embed: true,
                    episodes: [	
					 "https://youtu.be/qUCJlgY-ZTw",//1
					 "https://youtu.be/KT5Ubxaaw3s"//2
					 ]
				 },
	              {
	                title: "Frieren S1 lòng tiếng S2",
                    cover: "https://image.tmdb.org/t/p/original/iri7K5jjRtCrNwqZpqFlnEPSKsW.jpg",
					embed: true,
                    episodes: [	
					 "https://youtu.be/IsPpmZpVmNA",//1
					 "https://youtu.be/3OFiv3c3B3g"//2
					 ]
				  },  
				   {
				     title: "Hori-san Và Miyamura-kun",
                     cover: "https://image.tmdb.org/t/p/original/917VL7zHTaltnEBDrKWVITTsvLy.jpg",
				     embed: true,
                     episodes: [	
					  "https://s3.phim1280.tv/20240611/BnHzAIAs/2000kb/hls/index.m3u8",//1
					  "https://s3.phim1280.tv/20240611/FTf4RBah/2000kb/hls/index.m3u8",//2
					  "https://s3.phim1280.tv/20240611/IbdHZCZl/2000kb/hls/index.m3u8",//3
					  "https://s3.phim1280.tv/20240611/ZpWUfe4j/2000kb/hls/index.m3u8",//4
					  "https://s3.phim1280.tv/20240611/7HgB0ZOM/2000kb/hls/index.m3u8",//5
					  "https://s3.phim1280.tv/20240611/WpaAu0yK/2000kb/hls/index.m3u8",//6
				      "https://s3.phim1280.tv/20240611/rQxo773v/2000kb/hls/index.m3u8",//7
                      "https://s3.phim1280.tv/20240611/4DuxfOYA/2000kb/hls/index.m3u8",//8
				      "https://s3.phim1280.tv/20240611/hsECFzyN/2000kb/hls/index.m3u8",//9
					  "https://s3.phim1280.tv/20240611/TtyojFIJ/2000kb/hls/index.m3u8",//10
					  "https://s3.phim1280.tv/20240611/g6IubHj7/2000kb/hls/index.m3u8",//11
					  "https://s3.phim1280.tv/20240611/SzHYxx5s/2000kb/hls/index.m3u8",//12
					  "https://s3.phim1280.tv/20240611/ytdekpBF/2000kb/hls/index.m3u8"//13
					  ]
				  },
				   {
					 title: "Nàng Búp Bê Thử Đồ Của Tôi Biết Yêu",
                     cover: "https://image.tmdb.org/t/p/original/cmirHUaTxbpQF8zvMAeYhRxBZDo.jpg",
				     embed: true,
                     episodes: [
					  "https://b.cdnx1.tech/playlists/vs_121772/clean.m3u8?v=1789860980",//1
                      "https://b.cdnx1.tech/playlists/vs_121773/clean.m3u8?v=1789860948",//2
                      "https://b.cdnx1.tech/playlists/vs_121774/clean.m3u8?v=1789860970",//3
                      "https://b.cdnx1.tech/playlists/vs_121775/clean.m3u8?v=1789860476",//4
                      "https://b.cdnx1.tech/playlists/vs_121776/clean.m3u8?v=1789860541",//5
                      "https://b.cdnx1.tech/playlists/vs_121777/clean.m3u8?v=1789860554",//6
                      "https://b.cdnx1.tech/playlists/vs_121778/clean.m3u8?v=1789860571",//7
                      "https://b.cdnx1.tech/playlists/vs_121779/clean.m3u8?v=1789860621",//8
                      "https://b.cdnx1.tech/playlists/vs_121780/clean.m3u8?v=1789860625",//9
                      "https://b.cdnx1.tech/playlists/vs_121781/clean.m3u8?v=1789860641",//10
                      "https://b.cdnx1.tech/playlists/vs_121782/clean.m3u8?v=1789860672",//11
                      "https://b.cdnx1.tech/playlists/vs_115368/clean.m3u8?v=1789851095"//12
					  ]
				   },
					{ 
					  title: "Vào Ma Giới rồi đấy! Iruma-kun", 
		              cover: "https://phimimg.com/upload/vod/20240615-1/e689dba1b6770913d941fa0c0951d5c7.jpg",
		              embed: true,
					  episodes: [
					   "https://youtu.be/xZoq1A-Fq68?si=ZSPax0KNRpZ4ysZt",//s1
					   "https://youtu.be/kGz65uYmkCQ?si=JmCELFymMFJDQjDD",//s2
					   "https://youtu.be/-2EWMwcdYDI?si=Xd6LA-dEmrSZyrnd",//s3
					   "https://youtu.be/36ECgehwA5k?si=rsl_VEXTsQpxaoKY"//s4
					   ]

					 
			       }
	             ]
               },
               {
	                   name: "Phim hay netflix",
		               movies:[
		                   {
	                          title: "Lâu Đài Bay Của Pháp Sư Howl",
		                      link: "https://b.cdnx1.tech/playlists/vs_78276/clean.m3u8?v=1789700530",
		                      cover: "https://image.tmdb.org/t/p/original/jEa7VIZvKYr3iACvcfNqGWDUIun.jpg",
			                  embed: true
						   },
						    {
							  title: "Mộ đom đốm",
		                      link: "https://s6.kkphimplayer6.com/20250906/ZwJb9uc5/3500kb/hls/index.m3u8",
		                      cover: "https://kenh14cdn.com/203336854389633024/2025/1/7/46430911019184001820034381159483310087651824n-17362448185131654208583-1736258131196-17362581313381152880962.jpg",
			                  embed: true
						   			 
			    }
		       ]
	          }
	        ];
	   
