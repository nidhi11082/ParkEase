let rides = [

{ id:1, name:"Thunder Coaster", price:700, type:"Thrill", rating:4.7, trending:true, wait:"30 min", img:"https://picsum.photos/400/300?1" },
{ id:2, name:"Sky Drop", price:650, type:"Thrill", rating:4.5, trending:true, wait:"25 min", img:"https://picsum.photos/400/300?2" },
{ id:3, name:"Ferris Wheel", price:300, type:"Family", rating:4.2, trending:false, wait:"10 min", img:"https://picsum.photos/400/300?3" },
{ id:4, name:"Water Splash", price:500, type:"Water", rating:4.6, trending:true, wait:"20 min", img:"https://picsum.photos/400/300?4" },
{ id:5, name:"Haunted House", price:450, type:"Thrill", rating:4.3, trending:false, wait:"15 min", img:"https://picsum.photos/400/300?5" },
{ id:6, name:"Wave Pool", price:350, type:"Water", rating:4.1, trending:false, wait:"18 min", img:"https://picsum.photos/400/300?6" },
{ id:7, name:"Mini Train", price:200, type:"Family", rating:4.0, trending:false, wait:"5 min", img:"https://picsum.photos/400/300?7" },
{ id:8, name:"Bumper Cars", price:300, type:"Family", rating:4.4, trending:true, wait:"12 min", img:"https://picsum.photos/400/300?8" },

{ id:9, name:"Roller Fury", price:800, type:"Thrill", rating:4.8, trending:true, wait:"35 min", img:"https://picsum.photos/400/300?9" },
{ id:10, name:"Lazy River", price:250, type:"Water", rating:4.1, trending:false, wait:"8 min", img:"https://picsum.photos/400/300?10" },
{ id:11, name:"Kids Carousel", price:150, type:"Family", rating:4.0, trending:false, wait:"6 min", img:"https://picsum.photos/400/300?11" },
{ id:12, name:"Drop Tower X", price:750, type:"Thrill", rating:4.6, trending:true, wait:"28 min", img:"https://picsum.photos/400/300?12" },

{ id:13, name:"Dragon Spin", price:550, type:"Thrill", rating:4.3, trending:false, wait:"20 min", img:"https://picsum.photos/400/300?13" },
{ id:14, name:"Splash Canyon", price:600, type:"Water", rating:4.5, trending:true, wait:"22 min", img:"https://picsum.photos/400/300?14" },
{ id:15, name:"Kids Fun Zone", price:180, type:"Family", rating:4.0, trending:false, wait:"7 min", img:"https://picsum.photos/400/300?15" },
{ id:16, name:"Sky Swing", price:400, type:"Thrill", rating:4.2, trending:false, wait:"14 min", img:"https://picsum.photos/400/300?16" },

{ id:17, name:"Pirate Ship", price:450, type:"Family", rating:4.3, trending:false, wait:"13 min", img:"https://picsum.photos/400/300?17" },
{ id:18, name:"Aqua Racer", price:520, type:"Water", rating:4.4, trending:true, wait:"19 min", img:"https://picsum.photos/400/300?18" },
{ id:19, name:"Mega Drop", price:750, type:"Thrill", rating:4.7, trending:true, wait:"30 min", img:"https://picsum.photos/400/300?19" },
{ id:20, name:"Family Coaster", price:350, type:"Family", rating:4.1, trending:false, wait:"11 min", img:"https://picsum.photos/400/300?20" },

{ id:21, name:"Lazy Splash", price:280, type:"Water", rating:4.0, trending:false, wait:"9 min", img:"https://picsum.photos/400/300?21" },
{ id:22, name:"Ghost Tunnel", price:420, type:"Thrill", rating:4.3, trending:false, wait:"16 min", img:"https://picsum.photos/400/300?22" },
{ id:23, name:"Mini Wheels", price:200, type:"Family", rating:4.1, trending:false, wait:"6 min", img:"https://picsum.photos/400/300?23" },
{ id:24, name:"Wave Rider", price:480, type:"Water", rating:4.5, trending:true, wait:"21 min", img:"https://picsum.photos/400/300?24" },

{ id:25, name:"Cyclone Twister", price:820, type:"Thrill", rating:4.8, trending:true, wait:"40 min", img:"https://picsum.photos/400/300?25" },
{ id:26, name:"Rain Dance Arena", price:320, type:"Water", rating:4.2, trending:false, wait:"12 min", img:"https://picsum.photos/400/300?26" },
{ id:27, name:"Toy Train Express", price:220, type:"Family", rating:4.1, trending:false, wait:"8 min", img:"https://picsum.photos/400/300?27" },
{ id:28, name:"Thunder Loop", price:780, type:"Thrill", rating:4.6, trending:true, wait:"32 min", img:"https://picsum.photos/400/300?28" },

{ id:29, name:"Blue Lagoon Pool", price:350, type:"Water", rating:4.3, trending:false, wait:"10 min", img:"https://picsum.photos/400/300?29" },
{ id:30, name:"Kids Jungle Ride", price:190, type:"Family", rating:4.0, trending:false, wait:"6 min", img:"https://picsum.photos/400/300?30" },
{ id:31, name:"Vortex Ride", price:700, type:"Thrill", rating:4.5, trending:true, wait:"28 min", img:"https://picsum.photos/400/300?31" },
{ id:32, name:"Splash Tower", price:540, type:"Water", rating:4.4, trending:true, wait:"20 min", img:"https://picsum.photos/400/300?32" },

{ id:33, name:"Magic Carpet", price:300, type:"Family", rating:4.2, trending:false, wait:"9 min", img:"https://picsum.photos/400/300?33" },
{ id:34, name:"Rocket Launcher Ride", price:850, type:"Thrill", rating:4.9, trending:true, wait:"42 min", img:"https://picsum.photos/400/300?34" },
{ id:35, name:"Wave Slide", price:360, type:"Water", rating:4.3, trending:false, wait:"11 min", img:"https://picsum.photos/400/300?35" },
{ id:36, name:"Mini Safari Ride", price:210, type:"Family", rating:4.1, trending:false, wait:"7 min", img:"https://picsum.photos/400/300?36" },

{ id:37, name:"Adrenaline Rush", price:900, type:"Thrill", rating:4.9, trending:true, wait:"45 min", img:"https://picsum.photos/400/300?37" },
{ id:38, name:"Aqua Tunnel Ride", price:480, type:"Water", rating:4.4, trending:true, wait:"18 min", img:"https://picsum.photos/400/300?38" },
{ id:39, name:"Balloon Ride", price:250, type:"Family", rating:4.2, trending:false, wait:"8 min", img:"https://picsum.photos/400/300?39" },
{ id:40, name:"Gravity Drop", price:880, type:"Thrill", rating:4.8, trending:true, wait:"38 min", img:"https://picsum.photos/400/300?40" },

{ id:41, name:"Waterfall Splash", price:520, type:"Water", rating:4.5, trending:true, wait:"19 min", img:"https://picsum.photos/400/300?41" },
{ id:42, name:"Mini Helicopter Ride", price:230, type:"Family", rating:4.1, trending:false, wait:"6 min", img:"https://picsum.photos/400/300?42" },
{ id:43, name:"Hyper Coaster", price:920, type:"Thrill", rating:4.9, trending:true, wait:"50 min", img:"https://picsum.photos/400/300?43" },
{ id:44, name:"Aqua Spin", price:470, type:"Water", rating:4.3, trending:false, wait:"14 min", img:"https://picsum.photos/400/300?44" },

{ id:45, name:"Kids Bouncy Land", price:180, type:"Family", rating:4.0, trending:false, wait:"5 min", img:"https://picsum.photos/400/300?45" },
{ id:46, name:"Fire Loop Ride", price:870, type:"Thrill", rating:4.8, trending:true, wait:"36 min", img:"https://picsum.photos/400/300?46" },
{ id:47, name:"Wave Twister", price:490, type:"Water", rating:4.4, trending:true, wait:"17 min", img:"https://picsum.photos/400/300?47" },
{ id:48, name:"Family Boat Ride", price:260, type:"Family", rating:4.2, trending:false, wait:"9 min", img:"https://picsum.photos/400/300?48" }

];