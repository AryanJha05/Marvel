
const movies = [
// PHASE 1
  {
    title: "Iron Man",
    phase: "1",
    release: "May 2, 2008",
    director: "Jon Favreau",
    rating: "7.9/10",
    poster: "https://i.pinimg.com/originals/d5/5e/f9/d55ef9d5da01ebde6ce6c84e68c41e75.jpg ",
    trailer: "https://www.youtube.com/watch?v=8ugaeA-nMTc",
    download: "https://t.me/DaringBaazYT/371"
  },
  {
    title: "The Incredible Hulk",
    phase: "1",
    release: " June 13, 2008",
    director: "Louis Leterrier",
    rating: "6.7/10",
    poster: "https://e0.pxfuel.com/wallpapers/242/385/desktop-wallpaper-the-incredible-hulk-2008-widescreen-poster-page-1.jpg",
    trailer: "https://www.youtube.com/watch?v=xbqNb2PFKKA",
    download: "https://t.me/DaringBaazYT/373"
  },
  {
    title: "Iron Man 2",
    phase: "1",
    release: "May 7, 2010",
    director: "Jon Favreau",
    rating: "7.0/10",
    poster: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/3ef1c248-3768-4222-990d-a9041e0d29f4/d2lp8b3-28dfa7f7-2461-47cd-b5b0-61866b61f864.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7InBhdGgiOiJcL2ZcLzNlZjFjMjQ4LTM3NjgtNDIyMi05OTBkLWE5MDQxZTBkMjlmNFwvZDJscDhiMy0yOGRmYTdmNy0yNDYxLTQ3Y2QtYjViMC02MTg2NmI2MWY4NjQuanBnIn1dXSwiYXVkIjpbInVybjpzZXJ2aWNlOmZpbGUuZG93bmxvYWQiXX0.X9RfqH9KwUczgvbLxdxJHpvEFyhBNaRibxdtEPLXioM",
    trailer: "https://www.youtube.com/watch?v=qsRZghNciIo",
    download: "https://t.me/DaringBaazYT/375"
  },
  {
    title: "Thor",
    phase: "1",
    release: "May 6, 2011",
    director: "Kenneth Branagh",
    rating: "7.0/10",
    poster: "http://pre09.deviantart.net/9724/th/pre/i/2010/204/8/c/thor_poster_by_alecx8.jpg",
    trailer: "https://www.youtube.com/watch?v=JOddp-nlNvQ",
    download: "https://t.me/DaringBaazYT/378"
  },
  {
    title: "Captain America: The First Avenger",
    phase: "1",
    release: "July 22, 2011",
    director: "Joe Johnston",
    rating: "6.9/10",
    poster: "http://cdn.collider.com/wp-content/uploads/captain-america-the-first-avenger-movie-poster.jpg",
    trailer: "https://www.youtube.com/watch?v=JerVrbLldXw",
    download: "https://t.me/DaringBaazYT/380"
  },
  {
    title: "The Avengers",
    phase: "1",
    release: "May 4, 2012",
    director: "Joss Whedon",
    rating: "8.0/10",
    poster: "http://images5.fanpop.com/image/photos/24700000/The-Avengers-poster-the-avengers-24746041-1557-2250.jpg",
    trailer: "https://www.youtube.com/watch?v=eOrNdBpGMv8",
    download: "https://t.me/DaringBaazYT/380"
  },
  
//   PHASE 2
  {
    title: "Iron Man 3",
    phase: "2",
    release: "May 3, 2013",
    director: "Shane Black",
    rating: "7.1/10",
    poster: "http://cdn.collider.com/wp-content/uploads/iron-man-3-international-poster.jpg",
    trailer: "https://www.youtube.com/watch?v=Ke1Y3P9D0Bc",
    download: "https://t.me/DaringBaazYT/385"
  },
  {
    title: "Thor: The Dark World",
    phase: "2",
    release: "November 8, 2013",
    director: "Alan Taylor",
    rating: "6.8/10",
    poster: "http://cdn.collider.com/wp-content/uploads/thor-the-dark-world-poster1.jpg",
    trailer: "https://www.youtube.com/watch?v=npvJ9FTgZbM",
    download: "https://t.me/DaringBaazYT/387"
  },
  {
    title: "Captain America: The Winter Soldier",
    phase: "2",
    release: "April 4, 2014",
    director: "Anthony Russo & Joe Russo",
    rating: "7.7/10",
    poster: "http://marveltoynews.com/wp-content/uploads/2013/11/Captain-America-The-Winter-Soldier-Poster.jpg",
    trailer: "https://www.youtube.com/watch?v=7SlILk2WMTI",
    download: "https://t.me/DaringBaazYT/389"
  },
  {
    title: "Guardians of the Galaxy - Vol 1",
    phase: "2",
    release: "August 1, 2014",
    director: "James Gunn",
    rating: "8.0/10",
    poster: "https://i.pinimg.com/originals/2e/08/c3/2e08c33c74d1386bef3a2c7d62c16165.jpg",
    trailer: "https://www.youtube.com/watch?v=d96cjJhvlMA",
    download: "https://t.me/DaringBaazYT/391"
  },
  {
    title: "Avengers: Age of Ultron",
    phase: "2",
    release: "May 1, 2015",
    director: "Joss Whedon",
    rating: "7.3/10",
    poster: "http://www.slashfilm.com/wp/wp-content/images/Avengers-Age-of-Ultron-Poster.jpg",
    trailer: "https://www.youtube.com/watch?v=tmeOjFno6Do",
    download: "https://t.me/DaringBaazYT/394"
  },
  {
    title: "Ant-Man",
    phase: "2",
    release: "July 17, 2015",
    director: "Peyton Reed",
    rating: "7.2/10",
    poster: "http://cdn.collider.com/wp-content/uploads/2015/05/ant-man-poster-1.jpg",
    trailer: "https://www.youtube.com/watch?v=pWdKf3MneyI",
    download: "https://t.me/DaringBaazYT/396"
  },
// PHASE 3
  {
    title: "Captain America: Civil War",
    phase: "3",
    release: "May 6, 2016",
    director: "Anthony Russo & Joe Russo",
    rating: "7.8/10",
    poster: "http://cdn.collider.com/wp-content/uploads/2015/11/captain-america-civil-war-poster1.jpg",
    trailer: "https://www.youtube.com/watch?v=dKrVegVI0Us",
    download: "https://t.me/DaringBaazYT/399"
  },
  {
    title: "Doctor Strange",
    phase: "3",
    release: "November 4, 2016",
    director: "Scott Derrickson",
    rating: "7.5/10",
    poster: "https://lumiere-a.akamaihd.net/v1/images/p_doctorstrange_19918_516f94d3.jpeg?region=0%2C0%2C540%2C810",
    trailer: "https://www.youtube.com/watch?v=HSzx-zryEgM",
    download: "https://t.me/DaringBaazYT/401"
  },
  {
    title: "Guardians of the Galaxy - Vol. 2",
    phase: "3",
    release: "April 10, 2017",
    director: "James Gunn",
    rating: "7.6/10",
    poster: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2020/11/IMG_0771-scaled.jpeg",
    trailer: "https://www.youtube.com/watch?v=dW1BIid8Osg",
    download: "https://t.me/DaringBaazYT/403"
  },
  {
    title: "Spider-Man: Homecoming",
    phase: "3",
    release: "July 7, 2017",
    director: "Jon Watts",
    rating: "7.4/10",
    poster: "https://www.vintagemovieposters.co.uk/wp-content/uploads/2021/12/IMG_4460-scaled.jpeg",
    trailer: "https://www.youtube.com/watch?v=U0D3AOldjMU",
    download: "https://t.me/DaringBaazYT/405"
  },
  {
    title: "Thor: Ragnarok",
    phase: "3",
    release: "November 3, 2017",
    director: "Taika Waititi",
    rating: "7.9/10",
    poster: "https://vignette.wikia.nocookie.net/marvelcinematicuniverse/images/2/25/Thor_Ragnarok_Thor_Poster.jpg/revision/latest?cb=20171108164937",
    trailer: "https://www.youtube.com/watch?v=ue80QwXMRHg",
    download: "https://t.me/DaringBaazYT/407"
  },
  {
    title: "Black Panther",
    phase: "3",
    release: "February 16, 2018",
    director: "Ryan Coogler",
    rating: "7.3/10",
    poster: "http://cdn.collider.com/wp-content/uploads/2017/06/black-panther-movie-poster-teaser.jpg",
    trailer: "https://www.youtube.com/watch?v=xjDjIWPwcPU",
    download: "https://t.me/DaringBaazYT/409"
  },
  {
    title: "Avengers: Infinity War",
    phase: "3",
    release: "April 27, 2018",
    director: "Anthony Russo & Joe Russo",
    rating: "8.4/10",
    poster: "http://www.blackfilm.com/read/wp-content/uploads/2018/03/Avengers-Infinity-War-new-poster.jpg",
    trailer: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    download: "https://t.me/DaringBaazYT/411"
  },
  {
    title: "Ant-Man and the Wasp",
    phase: "3",
    release: "July 6, 2018",
    director: "Peyton Reed",
    rating: "7.0/10",
    poster: "http://assets1.ignimgs.com/2018/06/11/ant-man-andthe-wasp-dolby-poster-1528754054559.jpg",
    trailer: "https://www.youtube.com/watch?v=UUkn-enk2RU",
    download: "https://t.me/DaringBaazYT/413"
  },
  {
    title: "Captain Marvel",
    phase: "3",
    release: "March 8, 2019",
    director: "Anna Boden & Ryan Fleck",
    rating: "6.8/10",
    poster: "http://cdn01.cdn.justjared.com/wp-content/uploads/2018/12/marvel-poster/captain-marvel-poster.jpg",
    trailer: "https://www.youtube.com/watch?v=Z1BCujX3pw8",
    download: "https://t.me/DaringBaazYT/415"
  },
  {
    title: "Avengers: Endgame",
    phase: "3",
    release: " April 26, 2019",
    director: "Anthony Russo & Joe Russo",
    rating: "8.4/10",
    poster: "https://i.pinimg.com/originals/8a/47/f3/8a47f371021d3a92def7379dc9771121.png",
    trailer: "https://www.youtube.com/watch?v=TcMBFSGVi1c",
    download: "https://t.me/DaringBaazYT/417"
  },
  {
    title: "Spider-Man: Far From Home",
    phase: "3",
    release: "July 2, 2019",
    director: "Jon Watts",
    rating: "7.4/10",
    poster: "https://dx35vtwkllhj9.cloudfront.net/sonypictures/spider-man-far-from-home/images/regions/us/onesheet.jpg",
    trailer: "https://www.youtube.com/watch?v=Nt9L1jCKGnE",
    download: "https://t.me/DaringBaazYT/419"
  },
  
// PHASE 4
  {
    title: "Black Widow",
    phase: "4",
    release: " July 9, 2021",
    director: "Cate Shortland",
    rating: "6.7/10",
    poster: "https://static1.moviewebimages.com/wordpress/wp-content/uploads/movie/GsFpen1fxCddf7aSt6JVeBMeZG30Je.jpg",
    trailer: "https://www.youtube.com/watch?v=ybji16u608U",
    download: "https://t.me/DaringBaazYT/422"
  },
  {
    title: "Shang-Chi and the Legend of the Ten Rings",
    phase: "4",
    release: "Sept 3, 2021",
    director: "Destin Daniel Cretton",
    rating: "7.4/10",
    poster: "https://i.pinimg.com/originals/47/c2/bf/47c2bf6db5c28d8fd986bb7ff20614e9.jpg",
    trailer: "https://www.youtube.com/watch?v=8YjFbMbfXaQ",
    download: "https://t.me/DaringBaazYT/424"
  },
  {
    title: "Eternals",
    phase: "4",
    release: "November 5, 2021",
    director: "Chloé Zhao",
    rating: "6.3/10",
    poster: "https://lumiere-a.akamaihd.net/v1/images/eternals_genavailposter_v3_jan12_lg_a0c7298d.jpeg",
    trailer: "https://www.youtube.com/watch?v=x_me3xsvDgk",
    download: "https://t.me/DaringBaazYT/426"
  },
  {
    title: "Spider-Man: No Way Home",
    phase: "4",
    release: "December 17, 2021",
    director: "Jon Watts",
    rating: "8.2/10",
    poster: "https://m.media-amazon.com/images/I/81i9V1jlCsL._AC_SL1500_.jpg",
    trailer: "https://www.youtube.com/watch?v=JfVOs4VSpmA",
    download: "https://t.me/DaringBaazYT/428"
  },
  {
    title: "Doctor Strange in the Multiverse of Madness",
    phase: "4",
    release: "May 6, 2022",
    director: "Sam Raimi",
    rating: "6.9/10",
    poster: "https://mlpnk72yciwc.i.optimole.com/cqhiHLc.WqA8~2eefa/w:auto/h:auto/q:75/https://bleedingcool.com/wp-content/uploads/2022/04/FPn5XwMVgAE8v2x.jpeg",
    trailer: "https://www.youtube.com/watch?v=aWzlQ2N6qqg",
    download: "https://t.me/DaringBaazYT/430"
  },
  {
    title: "Thor: Love and Thunder",
    phase: "4",
    release: "July 8, 2022",
    director: "Taika Waititi",
    rating: "6.2/10",
    poster: "https://i.ebayimg.com/images/g/R6MAAOSwLbpiWL7K/s-l1600.jpg",
    trailer: "https://www.youtube.com/watch?v=Go8nTmfrQd8",
    download: "https://t.me/DaringBaazYT/432"
  },
  {
    title: "Black Panther: Wakanda Forever",
    phase: "4",
    release: "November 11, 2022",
    director: "Ryan Coogler",
    rating: "6.7/10",
    poster: "https://preview.redd.it/black-panther-wakanda-forever-poster-design-art-by-v0-wyrh4s1mrfq91.jpg?auto=webp&s=4b8e9eef559596ee4e444ea649b3437f73e5c4e8",
    trailer: "https://www.youtube.com/watch?v=_Z3QKkl1WyM",
    download: "https://t.me/DaringBaazYT/434"
  },
  {
    title: "WandaVision",
    phase: "4",
    release: "Jan 15, 2021",
    director: "Jac Schaeffer",
    rating: "8.0/10",
    poster: "https://thedirect.s3.amazonaws.com/media/photos/EtJGaDLXMAMTGKy.jpg",
    trailer: "https://www.youtube.com/watch?v=sj9J2ecsSpo",
    download: "#"
  },
  {
    title: "The Falcon and the Winter Soldier",
    phase: "4",
    release: "Mar 19, 2021",
    director: "Malcolm Spellman",
    rating: "7.1/10",
    poster: "https://cdna.artstation.com/p/assets/images/images/019/621/758/large/mdesign-digital-artwork-falcon-and-the-winter-soldier-poster.jpg?1564320065",
    trailer: "https://www.youtube.com/watch?v=IWBsDaFWyTE",
    download: "https://t.me/DaringBaazYT/823"
  },
  {
    title: "Loki (Season-1)",
    phase: "4",
    release: "Jun 9, 2021",
    director: "Kate Herron",
    rating: "8.2/10",
    poster: "https://thereelbits.com/wp-content/uploads/2021/07/loki-poster.jpeg",
    trailer: "https://www.youtube.com/watch?v=nW948Va-l10",
    download: "#"
  },
  {
    title: "What If...? (Season-1)",
    phase: "4",
    release: "Aug 11, 2021",
    director: "Bryan Andrews",
    rating: "7.4/10",
    poster: "https://i.pinimg.com/736x/62/d4/3b/62d43b73f36577a47210938e3b93f309.jpg",
    trailer: "https://www.youtube.com/watch?v=x9D0uUKJ5KI",
    download: "#"
  },
  {
    title: "Hawkeye",
    phase: "4",
    release: "Nov 24, 2021",
    director: "Rhys Thomas & Bert & Bertie",
    rating: "7.4/10",
    poster: "https://preview.redd.it/new-official-poster-for-hawkeye-v0-mmrsdw9exy6a1.jpg?width=640&crop=smart&auto=webp&s=6e5a1ffcf268962d9084a6ea4902b0533226cfd4",
    trailer: "https://www.youtube.com/watch?v=5VYb3B1ETlk",
    download: "#"
  },
   {
    title: "Moon Knight",
    phase: "4",
    release: "Mar 30, 2022",
    director: "Mohamed Diab",
    rating: "7.3/10",
    poster: "https://static.posters.cz/image/1300/posters/marvel-moon-knight-i130728.jpg",
    trailer: "https://www.youtube.com/watch?v=x7Krla_UxRg",
    download: "#"
  },
   {
    title: "Ms. Marvel",
    phase: "4",
    release: "Jun 8, 2022",
    director: "Adil El Arbi & Bilall Fallah",
    rating: "6.2/10",
    poster: "https://images6.fanpop.com/image/photos/44300000/Marvel-Studios-Ms-Marvel-Official-Poster-marvel-cinematic-universe-44341341-540-800.jpg",
    trailer: "https://www.youtube.com/watch?v=m9EX0f6V11Y",
    download: "#"
  },
   {
    title: "She-Hulk: Attorney at Law",
    phase: "4",
    release: "Aug 18, 2022",
    director: "Kat Coiro",
    rating: "5.2/10",
    poster: "https://i.pinimg.com/736x/25/d5/ea/25d5ea4a6d104603bf11670e4c307d1f.jpg",
    trailer: "https://www.youtube.com/watch?v=u7JsKhI2An0",
    download: "#"
  },

  // PHASE 5
   {
    title: "Ant-Man and the Wasp: Quantumania",
    phase: "5",
    release: "Feb 17, 2023",
    director: "Peyton Reed",
    rating: "6.0/10",
    poster: "https://posterspy.com/wp-content/uploads/2023/01/ant-man-and-the-wasp-quantumania.jpg",
    trailer: "https://www.youtube.com/watch?v=ZlNFpri-Y40",
    download: "https://t.me/DaringBaazYT/437"
  },
   {
    title: "Guardians of the Galaxy Vol. 3",
    phase: "5",
    release: "May 5, 2023",
    director: "James Gunn",
    rating: "7.9/10",
    poster: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6508d53d-9f08-4740-a8a1-d26e4506f78a/detgxzi-6277fddb-9d41-4d09-8854-5f3407b3efa6.jpg/v1/fill/w_1280,h_1811,q_75,strp/guardians_of_the_galaxy_vol_3_poster_by_marvelmango_detgxzi-fullview.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTgxMSIsInBhdGgiOiJcL2ZcLzY1MDhkNTNkLTlmMDgtNDc0MC1hOGExLWQyNmU0NTA2Zjc4YVwvZGV0Z3h6aS02Mjc3ZmRkYi05ZDQxLTRkMDktODg1NC01ZjM0MDdiM2VmYTYuanBnIiwid2lkdGgiOiI8PTEyODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.yeJTCLtpExnAbGlzWCsXBcOgXzj1yYVXZeNOwDE-nc8",
    trailer: "https://www.youtube.com/watch?v=u3V5KDHRQvk",
    download: "https://t.me/DaringBaazYT/439"
  },
   {
    title: "The Marvels",
    phase: "5",
    release: "Nov 10, 2023",
    director: "Nia DaCosta",
    rating: "5.5/10",
    poster: "https://image.tmdb.org/t/p/original/y4YMYsGSMwu8e985g0Zbumvqxld.jpg",
    trailer: "https://www.youtube.com/watch?v=wS_qbDztgVY",
    download: "https://t.me/DaringBaazYT/441"
  },
   {
    title: "Secret Invasion",
    phase: "5",
    release: " Jun 21, 2023",
    director: "Kyle Bradstreet",
    rating: "6.0/10",
    poster: "https://i.pinimg.com/736x/5f/51/fb/5f51fbef38d4675721fc6be13c90e375.jpg",
    trailer: "https://www.youtube.com/watch?v=Tp_YZNqNBhw",
    download: "#"
  },
   {
    title: "Loki (Season 2)",
    phase: "5",
    release: "Oct 5, 2023",
    director: "Justin Benson & Aaron Moorhead",
    rating: "8.2/10",
    poster: "https://sbstatesman.com/wp-content/uploads/2023/11/loki.jpg",
    trailer: "https://www.youtube.com/watch?v=dug56u8NN7g",
    download: "#"
  },
   {
    title: "Echo",
    phase: "5",
    release: "Jan 9, 2024",
    director: "Sydney Freeland",
    rating: "6.2/10",
    poster: "https://i.imgur.com/KyUm3kF.jpg",
    trailer: "https://www.youtube.com/watch?v=AFUKnherhuw",
    download: "#"
  },
   {
    title: "Agatha: Darkhold Diaries",
    phase: "5",
    release: "Sep 18, 2024",
    director: "Jac Schaeffer",
    rating: "7.0/10",
    poster: "https://pics.filmaffinity.com/Agatha_Darkhold_Diaries_Miniserie_de_TV-813494334-large.jpg",
    trailer: "https://www.youtube.com/watch?v=R9pXbNz6Vbw",
    download: "#"
  },
  {
    title: "Daredevil: Born Again",
    phase: "5",
    release: "Mar 4, 2025",
    director: "Matt Corman & Chris Ord",
    rating: "TBD",
    poster: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/401b3c1b-bd1d-4d3e-97a6-922ad3edd7bc/dfknm4b-07c03e09-beca-4fd2-a1da-932ac1321ec1.png/v1/fill/w_800,h_999,q_70,strp/daredevil___born_again__2023__fanart_poster_by_ronniecavalcanteart_dfknm4b-pre.jpg?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9MTM1MCIsInBhdGgiOiJcL2ZcLzQwMWIzYzFiLWJkMWQtNGQzZS05N2E2LTkyMmFkM2VkZDdiY1wvZGZrbm00Yi0wN2MwM2UwOS1iZWNhLTRmZDItYTFkYS05MzJhYzEzMjFlYzEucG5nIiwid2lkdGgiOiI8PTEwODAifV1dLCJhdWQiOlsidXJuOnNlcnZpY2U6aW1hZ2Uub3BlcmF0aW9ucyJdfQ.fNtE02faNwSsRmkmL5uQYPLepTUc0Fni0KqEy-VaZj8",
    trailer: "https://www.youtube.com/watch?v=7xALolZzhSM",
    download: "#"
  },
  {
    title: "Deadpool & Wolverine",
    phase: "5",
    release: "Jul 26, 2024",
    director: "Shawn Levy",
    rating: "7.8/10",
    poster: "https://image.tmdb.org/t/p/original/jbwYaoYWZwxtPP76AZnfYKQjCEB.jpg",
    trailer: "https://www.youtube.com/watch?v=73_1biulkYk",
    download: "https://t.me/DaringBaazYT/443"
  },
];

function createMovieCard(movie) {
  // Ensure all required fields exist with fallbacks
  const title = movie.title || "Unknown Title";
  const phase = movie.phase || "?";
  const release = movie.release || "Unknown Date";
  const director = movie.director || "Unknown Director";
  const rating = movie.rating || "N/A";
  const poster = movie.poster || "https://via.placeholder.com/300x450/2d2d2d/ffffff?text=Movie+Poster";
  const trailer = movie.trailer || "#";
  const download = movie.download || "#";

  return `
    <div class="movie-card" data-phase="${phase}" data-title="${title.toLowerCase()}">
      <img src="${poster}" alt="${title} Poster" onerror="this.src='https://via.placeholder.com/300x450/2d2d2d/ffffff?text=Movie+Poster'" />
      <div class="movie-details">
        <h3>${title}</h3>
        <p><strong>Phase:</strong> ${phase}</p>
        <p><strong>Release:</strong> ${release}</p>
        <p><strong>Director:</strong> ${director}</p>
        <p><strong>Rating:</strong> ${rating}</p>
      </div>
      <div class="buttons">
        <a href="${trailer}" target="_blank" rel="noopener noreferrer">🎬 Watch Trailer</a>
        <a href="${download}" target="_blank" rel="noopener noreferrer">📥 Download</a>
      </div>
    </div>
  `;
}

let currentFilter = "all";
let currentSearch = "";

// IMMEDIATE TEST - Execute right now
console.log("JavaScript is loading...");
console.log("Movies array length:", movies.length);
console.log("First movie:", movies[0]);
console.log("Last movie:", movies[movies.length - 1]);

// Test if we can access movie properties
if (movies.length > 0) {
  console.log("Sample movie data:");
  console.log("- Title:", movies[0].title);
  console.log("- Phase:", movies[0].phase);
  console.log("- Poster:", movies[0].poster);
}

// FORCE IMMEDIATE MOVIE DISPLAY - No waiting for DOM
setTimeout(function() {
  console.log("Force display timeout triggered...");
  const container = document.getElementById("movieContainer");
  if (container) {
    console.log("Container found in timeout, adding movies directly...");
    const directHTML = `
      <div style="background: red; color: white; padding: 30px; margin: 20px; border: 3px solid yellow; text-align: center; font-size: 20px;">
        <h2>DIRECT MOVIE TEST</h2>
        <p>Movies loaded: ${movies.length}</p>
        <p>First movie: ${movies[0] ? movies[0].title : 'None'}</p>
      </div>
      <div style="background: blue; color: white; padding: 20px; margin: 20px; border: 2px solid white; border-radius: 10px;">
        <h3>${movies[0].title}</h3>
        <p>Phase: ${movies[0].phase}</p>
        <p>Release: ${movies[0].release}</p>
      </div>
    `;
    container.innerHTML = directHTML;
    console.log("Direct HTML added to container!");
  } else {
    console.log("Container NOT found in timeout!");
  }
}, 100);

let isGridView = true;

function filterAndSearchMovies() {
  const filtered = movies.filter(movie => {
    const matchesPhase = currentFilter === "all" || movie.phase === currentFilter;
    const matchesSearch = movie.title.toLowerCase().includes(currentSearch.toLowerCase());
    return matchesPhase && matchesSearch;
  });
  
  return filtered;
}

function renderMovies() {
  console.log('renderMovies called');
  console.log('Movies array accessible:', Array.isArray(movies));
  console.log('Movies count:', movies.length);
  
  const container = document.getElementById("movieContainer");
  const noResults = document.getElementById("noResults");
  
  // Check if elements exist
  if (!container) {
    console.error("movieContainer element not found");
    return;
  }
  
  console.log('Container found! Proceeding with movie rendering...');
  
  // FORCE DISPLAY TEST - Show first 3 movies as simple cards
  if (movies.length > 0) {
    const testHTML = movies.slice(0, 3).map((movie, index) => `
      <div style="background: linear-gradient(135deg, #1a1a1a, #333); color: white; padding: 20px; margin: 15px; border-radius: 15px; border: 2px solid #dc143c; max-width: 300px; text-align: center;">
        <h3 style="color: #ffd700; margin-bottom: 10px;">${movie.title}</h3>
        <p><strong>Phase:</strong> ${movie.phase}</p>
        <p><strong>Release:</strong> ${movie.release}</p>
        <p><strong>Director:</strong> ${movie.director}</p>
        <p><strong>Rating:</strong> ${movie.rating}</p>
        <div style="margin-top: 15px;">
          <img src="${movie.poster}" alt="${movie.title}" style="width: 100px; height: 150px; object-fit: cover; border-radius: 8px;" />
        </div>
      </div>
    `).join('');
    
    container.innerHTML = testHTML;
    console.log('Test movies displayed successfully!');
    return;
  }
  
  try {
    const filteredMovies = filterAndSearchMovies();
    console.log('Filtered movies:', filteredMovies.length);
    
    if (filteredMovies.length === 0) {
      container.innerHTML = '<div style="color: white; padding: 20px; text-align: center;">No movies found. Check your search/filter.</div>';
      if (noResults) noResults.style.display = "block";
      return;
    }
    
    if (noResults) noResults.style.display = "none";
    
    // Update view class
    container.className = `movie-container ${isGridView ? 'grid-view' : 'list-view'}`;
    
    // Build all movie cards
    let movieHTML = '';
    filteredMovies.forEach((movie, index) => {
      try {
        console.log(`Creating card ${index + 1}: ${movie.title}`);
        movieHTML += createMovieCard(movie);
      } catch (error) {
        console.error("Error creating movie card:", error, movie);
        // Add a simple fallback card
        movieHTML += `
          <div style="background: #333; color: white; padding: 20px; margin: 10px; border-radius: 10px; text-align: center;">
            <h3>${movie.title}</h3>
            <p>Phase ${movie.phase}</p>
            <p>Error loading full card</p>
          </div>
        `;
      }
    });
    
    container.innerHTML = movieHTML;
    console.log('Movies rendered successfully - Total cards:', filteredMovies.length);
  } catch (error) {
    console.error("Error rendering movies:", error);
    container.innerHTML = '<div style="color: red; padding: 20px;">Error loading movies: ' + error.message + '</div>';
  }
}

// Search functionality - Execute immediately for faster loading
(function() {
  try {
    const searchInput = document.getElementById("searchInput");
    const clearSearch = document.getElementById("clearSearch");
    const phaseSelect = document.getElementById("phaseSelect");
    const scrollToTopBtn = document.getElementById("scrollToTop");
    
    // Check if all required elements exist
    const requiredElements = [searchInput, clearSearch, phaseSelect, scrollToTopBtn];
    const missingElements = requiredElements.filter(element => !element);
    
    if (missingElements.length > 0) {
      console.error("Some required elements are missing from the DOM");
      // Still try to render movies even if some controls are missing
      renderMovies();
      return;
    }
  
    // Search input handler
    searchInput.addEventListener("input", function() {
      currentSearch = this.value;
      clearSearch.style.display = this.value ? "block" : "none";
      renderMovies();
    });
    
    // Clear search
    clearSearch.addEventListener("click", function() {
      searchInput.value = "";
      currentSearch = "";
      this.style.display = "none";
      renderMovies();
    });
    
    // Phase filter
    phaseSelect.addEventListener("change", function() {
      currentFilter = this.value;
      renderMovies();
    });
    
    // Scroll to top functionality
    window.addEventListener("scroll", function() {
      if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add("visible");
      } else {
        scrollToTopBtn.classList.remove("visible");
      }
    });
    
    scrollToTopBtn.addEventListener("click", function() {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
    
    // Initial load
    renderMovies();
  } catch (error) {
    console.error("Error initializing page:", error);
    // Fallback: try to render movies anyway
    renderMovies();
  }
})(); // Execute immediately

// Add some keyboard shortcuts
document.addEventListener('keydown', function(e) {
  if (e.ctrlKey && e.key === '/') {
    e.preventDefault();
    document.getElementById('searchInput').focus();
  }
  
  if (e.key === 'Escape') {
    document.getElementById('searchInput').blur();
  }
});

// Navigation Toggle Functionality
document.addEventListener('DOMContentLoaded', function() {
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Toggle mobile menu
  if (navToggle) {
    navToggle.addEventListener('click', function() {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });
  }

  // Close menu when clicking on a link
  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navToggle.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
  
  // Initialize movies after DOM is loaded
  console.log('DOM loaded, initializing movies...');
  renderMovies();
  
  // Additional fallback calls
  setTimeout(function() {
    console.log('Additional renderMovies call...');
    renderMovies();
  }, 500);
  
  setTimeout(function() {
    console.log('Final renderMovies call...');
    renderMovies();
  }, 1000);

  // Smooth scrolling for navigation links
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      
      if (targetId.startsWith('#')) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
          const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
          window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // Add scroll effect to navbar
  window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
      navbar.style.background = 'linear-gradient(135deg, rgba(26, 26, 26, 0.98) 0%, rgba(230, 36, 41, 0.15) 50%, rgba(10, 10, 10, 0.98) 100%)';
    } else {
      navbar.style.background = 'linear-gradient(135deg, rgba(26, 26, 26, 0.95) 0%, rgba(230, 36, 41, 0.1) 50%, rgba(10, 10, 10, 0.95) 100%)';
    }
  });

  // Hero scroll indicator functionality
  const scrollIndicator = document.querySelector('.hero-scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.addEventListener('click', function() {
      const heroSection = document.querySelector('.hero-section');
      const nextSection = heroSection.nextElementSibling;
      if (nextSection) {
        const offsetTop = nextSection.offsetTop - 80;
        window.scrollTo({
          top: offsetTop,
          behavior: 'smooth'
        });
      }
    });
  }

  // Add animation delays for hero cards
  const heroCards = document.querySelectorAll('.hero-card');
  heroCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.2}s`;
  });

  // Add animation delays for universe cards
  const universeCards = document.querySelectorAll('.universe-card');
  universeCards.forEach((card, index) => {
    card.style.animationDelay = `${index * 0.3}s`;
  });

  // Show all sections immediately - no loading animations
  const sections = document.querySelectorAll('.stats-section, .heroes-section, .timeline-section, .universe-section');
  sections.forEach(section => {
    section.style.opacity = '1'; // Show immediately
    section.style.transform = 'translateY(0)'; // No movement
    // No observer needed - instant display
  });
});

// Marvel Quotes Carousel
function initQuoteCarousel() {
  const quotes = document.querySelectorAll('.quote');
  if (quotes.length === 0) return;
  
  let currentQuote = 0;

  function showNextQuote() {
    quotes[currentQuote].classList.remove('active');
    currentQuote = (currentQuote + 1) % quotes.length;
    quotes[currentQuote].classList.add('active');
  }

  // Change quote every 2 seconds (faster)
  setInterval(showNextQuote, 2000);
}

// Initialize quote carousel when page loads
document.addEventListener('DOMContentLoaded', function() {
  initQuoteCarousel();
});
