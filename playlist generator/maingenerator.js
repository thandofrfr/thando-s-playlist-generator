        function generatePlaylist() {
            var moodSelected = document.getElementById("mood").value;
            var playlistTitle, imageUrl, playlistUrl; 
            var moods = ["blackandwhite", "outerworldly", "chill", "inlove"];
            var specialRandom = {
                title: "even space [deep dive] - curated by thando  & biscuits",
                image: "playlist covers/deep dive.jpg",
                url: "https://open.spotify.com/playlist/1fEhrsqoHps5rmDxVtSak5?si=936a2f8b8cd04e16"
            };

        switch(moodSelected) {
            case "blackandwhite":
                playlistTitle = "Black, White & Everything In Between - curated by thando & biscuits";
                imageUrl = "playlist covers/Black, White & Everything In Between_.jpg";
                playlistUrl = "https://open.spotify.com/playlist/1YWjmNHzhrlEwYHdRL5z59?si=590273497fb742fc";
                break;
            case "outerworldly":
                playlistTitle = "outer scope - curated by thando, biscuits & lola soul";
                imageUrl = "playlist covers/outer scope.png";
                playlistUrl = "https://open.spotify.com/playlist/1srwgvk9l0crpE8Ntscj2X?si=cb5e1916fe9e454c";
                break;
            case "chill":
                playlistTitle = "PETAL DRIFT, VOL 1 - curated by thando & genji";
                imageUrl = "playlist covers/ODE TO SUMMER/Group 16.png";
                playlistUrl = "https://open.spotify.com/playlist/6jTSMJQVhSlv4yOE8Fz1yY?si=8bdf720197dc4159";
                break;
            case "inlove":
                playlistTitle = "PETAL DRIFT VOL 3 - curated by thando";
                imageUrl = "playlist covers/ODE TO SUMMER/Group 17.png";
                playlistUrl = "https://open.spotify.com/playlist/2lMVysLaL3taGEhZF5kLpj?si=ed719b5927c04c2e";
                break;
            case "random":
                 if (Math.random() < 0.5) {
                        playlistTitle = specialRandom.title;
                        imageUrl = specialRandom.image;
                        playlistUrl = specialRandom.url;
                } else {
                        var randomMood = moods[Math.floor(Math.random() * moods.length)];
                        document.getElementById("mood").value = randomMood;
                        generatePlaylist();
                        return;
                }
                break;
            }

              var html = 'HERE IS YOUR PLAYLIST: <br> <a href="' + playlistUrl + '" target="_blank">' + playlistTitle + '</a>';
                if (imageUrl) {
                html += '<br><img src="' + imageUrl + '" alt="playlist image" style="max-width:300px; margin-top:10px;">';
            }
        document.getElementById("playlist").innerHTML = html;
        }