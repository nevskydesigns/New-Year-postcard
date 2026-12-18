// Create frame options in DOM
const frameListEl = document.querySelector('.frame__list')
frameListEl.innerHTML = Object.entries(frameDict).map(([hex1, hex2]) => `
    <li class="frame__choice">
        <button class="frame__change" 
            style="background-image: repeating-linear-gradient(45deg, transparent, transparent 32px, ${hex1} 32px, ${hex1} 64px); background-color: ${hex2};">
        </button>
    </li>
`).join('');


// Create sticker options in DOM
const imageListEl = document.querySelector('.image__list')
imageListEl.innerHTML = Object.entries(stickersDict).map(([src, alt]) => `
    <li class="image__choice">
        <button class="image__change">
            <img class="image__item" src="${src}" alt="${alt}">
        </button>
    </li>
    `).join('');


// Create music list in DOM
const musicListEl = document.querySelector('.music__list')
musicListEl.innerHTML = Object.entries(musicDict).map(([song, artist]) => `
    <li class="music__item" data-song="${song}">${song} - ${artist}</li>
`).join('');


// Change font
const fontSelectForm = document.getElementById('font-select')
let fontValueBasic = fontSelectForm.value

const textArea = document.querySelector('.postcard__textarea')

function changeFont() {
    if(fontSelectForm.value === fontValueBasic) {
        return
    }
    fontValueBasic = fontSelectForm.value

    if(fontSelectForm.value === 'tenor sans') {
        textArea.style.fontFamily = 'Tenor Sans'
    }

    else if(fontSelectForm.value === 'marmelad') {
        textArea.style.fontFamily = 'Marmelad'
    }

    else if(fontSelectForm.value === 'cormorant garamond') {
        textArea.style.fontFamily = 'Cormorant Garamond'
    }

    else if(fontSelectForm.value === 'open sans') {
        textArea.style.fontFamily = 'Open Sans'
    }

    else if(fontSelectForm.value === 'brusnika') {
        textArea.style.fontFamily = 'Brusnika'
    }

    else if(fontSelectForm.value === 'soroka') {
        textArea.style.fontFamily = 'Soroka'
    }

    else if(fontSelectForm.value === 'intro script r') {
        textArea.style.fontFamily = 'Intro Script R'
    }
}

fontSelectForm.addEventListener('change', (changeFont))


// Change font size
const fontSizeForm = document.getElementById('font-size-select')
function changeFontSize() {
    textArea.style.fontSize = `${fontSizeForm.value}px`
} 

fontSizeForm.addEventListener('change', (changeFontSize))

// Change Bg
const bgSelectForm = document.getElementById('bg-select')
const postcardBody = document.querySelector('.postcard__body')

lightBgList = [
    'var(--frosty-silver)',
    'var(--cotton-field)',
    'var(--bone)',
    'var(--strawberry-cream)'
]

function changeBg() {
    const selectedColor = `var(--${bgSelectForm.value.replace(/\s+/g, '-')})`
    postcardBody.style.backgroundColor = selectedColor
    if (lightBgList.includes(selectedColor)) {
        textArea.style.color = '#222'
    }

    else {
        textArea.style.color = 'var(--white)'
    }
}

bgSelectForm.addEventListener('change', (changeBg))

// Show frame choice list
const frameChangeBtn = document.querySelector('.frame__select-btn')
const frameChangeSvg = frameChangeBtn.querySelector('svg')
const frameList = document.querySelector('.frame__list')

frameChangeBtn.addEventListener('click', () => {
    if(frameList.style.display !== 'grid') {
        frameList.style.display = 'grid'
        frameChangeSvg.style.transform = 'rotate(180deg)'
    }
    else{
        frameList.style.display = 'none'
        frameChangeSvg.style.transform = 'rotate(0deg)'
    }
})

// Change frame bg
const frame = document.querySelector('.postcard')
const frameChoice = document.querySelectorAll('.frame__change')

frameChoice.forEach((change) => {
    change.addEventListener('click', () => {
        postcard.style.backgroundImage = change.style.backgroundImage
        postcard.style.backgroundColor = change.style.backgroundColor

        frameChangeBtn.style.backgroundImage = change.style.backgroundImage
        frameChangeBtn.style.backgroundColor = change.style.backgroundColor

        frameList.style.display = 'none'
        frameChangeSvg.style.transform = 'rotate(0deg)'
    })
})

// Show image choice list
const imageSelectBtn = document.querySelector('.image__select-btn')
const imageSelectText = document.querySelector('.image__select-text')
const imageChangeSvg = imageSelectBtn.querySelector('svg')
const imageList = document.querySelector('.image__list')

imageSelectBtn.addEventListener('click', () => {
    if(imageList.style.display !== 'grid') {
        imageList.style.display = 'grid'
        imageChangeSvg.style.transform = 'rotate(180deg)'
    }
    else{
        imageList.style.display = 'none'
        imageChangeSvg.style.transform = 'rotate(0deg)'
    }
})

// Change image choice
const imageChange = document.querySelectorAll('.image__change')
const postcardSticker = document.querySelector('.postcard__sticker')

imageChange.forEach((change) => {
    change.addEventListener('click', () => {

        const imageBg = change.querySelector('img')
        postcardSticker.style.backgroundImage = `url(${imageBg.src})`
        imageSelectText.textContent = imageBg.alt

        imageList.style.display = 'none'
        imageChangeSvg.style.transform = 'rotate(0deg)'
        
    })
})

// Download postcard
const downloadBtn = document.querySelector('.download__btn')
const postcard = document.querySelector('.postcard')
const settings = document.querySelector('.settings')
const envelopeBody = document.querySelector('.envelope__body')
const envelopeOpener = document.querySelector('.envelope__opener')

const scale = 3
const rect = postcard.getBoundingClientRect();
downloadBtn.addEventListener('click', () => {
    if(textArea.value.length != 0) {
        settings.style.animation = 'settings-dissapear .5s ease-in forwards'
        sleep(1500).then (() => {
            envelopeBody.style.animation = 'envelope-move-down .5s ease-in forwards'
            postcard.style.zIndex = '-1'
            // envelopeOpener.style.zIndex = '-1'
        });
        sleep(3000).then (() => {
            envelopeBody.style.animation = ''
        });

        domtoimage.toPng(postcard, {
            // width: 1920,
            // height: 1080,
            width: rect.width * scale,
            height: rect.height * scale,
            style: {
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
                width: `${rect.width}px`,
                height: `${rect.height}px`}
        }) 
        .then(function (dataUrl) {
            const downloadLink = document.createElement('a')
            downloadLink.download = 'postcard.png'
            downloadLink.href = dataUrl
            downloadLink.click()
        })
    
        .catch(function (error) {
            console.error('Ошибка при генерации изображения:', error);
          })
    }

    else {
        textArea.setCustomValidity('Введите текст');
        textArea.reportValidity()

        textArea.addEventListener('input', () => {
            textArea.setCustomValidity('');
        })
    }
    
})

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

// Music player
const musicPlayer = document.querySelector('.music__player')
const musicThumbnail = document.querySelector('.music-playlist__thumbnail')
const musicTitle = document.querySelector('.music-playlist__title')
const musicDescr = document.querySelector('.music-playlist__descr')
const musicNext = document.querySelector('.next-btn')
const musicBack = document.querySelector('.back-btn')
const musicPlay = document.querySelector('.play-btn')
const musicBtnImg = musicPlay.querySelector('img')

let songsList = [
    {   
        src: 'music/Ava_Max-1_Wish.mp3',
        title: '1 Wish - Ava Max',
        thumbnail: 'img/ava-max.jpg'
    },

    {   
        src: 'music/Kadiatou-Christmas_night_with_you.mp3',
        title: 'Christmas night with you - Kadiatou',
        thumbnail: 'img/kadiatou.jpg'
    },
    {   
        src: 'music/Michael_Buble-Winter_Wonderland.mp3',
        title: 'Winter Wonderland - Michael Buble',
        thumbnail: 'img/michael_buble.jpg'
    },

    {
        src: 'music/Kelly_Clarkson-Underneath_The_Tree.mp3',
        title: 'Underneath the Tree - Kelly Clarkson',
        thumbnail: 'img/kelly_clarkson.jpg'
    },

    {
        src: 'music/Mariah_Carey-All_I_Want_For_Christmas_Is_You.mp3',
        title: 'All I Want for Christmas - Mariah Carey',
        thumbnail: 'img/mariah_carey.jpg'
    },

    {
        src: 'music/Sia-Candy_Cane_Lane.mp3',
        title: 'Candy Cane Lane - Sia',
        thumbnail: 'img/sia.jpg'
    },

    {
        src: 'music/Brenda_Lee-Rockin_Around_The_Christmas_Tree.mp3',
        title: 'Rockin Around The Christmas Tree - Brenda Lee',
        thumbnail: 'img/brenda_lee.jpg'
    },

    {
        src: 'music/Nat_King_Cole-The_Christmas_Song.mp3',
        title: 'The Christmas Song - Nat Ling Cole',
        thumbnail: 'img/nat_king.jpg'
    },

    {
        src: 'music/Dean_Martin-A_Marshmallow_World.mp3',
        title: 'A Marshmallow World - Dean Martin',
        thumbnail: 'img/dean_martin.jpg'
    },
    
    {
        src: 'music/Lyn_Lapid-Messed_Up_On_Christmas.mp3',
        title: 'Messed Up On Christmas - Lyn Lapid',
        thumbnail: 'img/lyn_lapid.jpg'
    },

    {
        src: 'music/Justin_Bieber-Mistletoe.mp3',
        title: 'Mistletoe - Justin Bieber',
        thumbnail: 'img/justin_bieber.jpg'
    },

    {
        src: 'music/Ariana_Grande-Santa_Tell_Me.mp3',
        title: 'Santa Tell Me - Ariana Grande',
        thumbnail: 'img/ariana_grande.jpg'
    },

    {
        src: 'music/Sabrina_Carpenter-A_Nonsense_Christmas.mp3',
        title: 'A Nonsense Christmas - Sabrina Carprenter',
        thumbnail: 'img/album-thumbnail.jpg'
    },

    {
        src: 'music/Sabrina_Carpenter-buy_me_presents.mp3',
        title: 'buy me presents - Sabrina Carprenter',
        thumbnail: 'img/album-thumbnail.jpg'
    },

    {
        src: 'music/Billie_Eilish-Have_Yourself_A_Merry_Little_Christmas.mp3',
        title: 'Have yourself a merry little christmas - Billie Eilish',
        thumbnail: 'img/billie_eilish.jpg'
    },
    
    {
        src: 'music/The_Boyz-Candle_Light.mp3',
        title: 'Candle Light - The Boyz',
        thumbnail: 'img/the_boyz.jpg'
    },
    
    {
        src: 'music/V-Winter_Ahead.mp3',
        title: 'Winter Ahead (feat. Park Hyo Shin) - V',
        thumbnail: 'img/v.jpg'
    },

    {
        src: 'music/Jonas_Brothers-I_Need_You_Christmas.mp3',
        title: 'I Need You Christmas - Jonas Brothers',
        thumbnail: 'img/jonas_brothers.jpg'
    },
    
    {
        src: 'music/Моя_Мишель-Зима_в_сердце.mp3',
        title: 'Зима в сердце - Моя Мишель',
        thumbnail: 'img/moya_mishel.jpg'
    },
    
    {
        src: 'music/Моя_Мишель-Ветер_меняет_направление.mp3',
        title: 'Ветер меняет напраление - Моя Мишель',
        thumbnail: 'img/moya_mishel.jpg'
    },
]

let musicProgress = document.querySelector('.music__progress')


function playPause() {
    if(musicBtnImg.src.endsWith('img/pause.svg')) {
        musicPlayer.pause()
        musicBtnImg.src = 'img/play.svg'
    }

    else {
        musicPlayer.play()
        musicBtnImg.src = 'img/pause.svg'
        // setInterval(() => {
        //     musicProgress.value = musicPlayer.currentTime
        // }, 500)
    }
}

musicPlayer.addEventListener('loadedmetadata', () => {
    musicProgress.max = musicPlayer.duration;
    musicProgress.value = 0;
});

// 2. Во время игры плавно двигаем ползунок
musicPlayer.addEventListener('timeupdate', () => {
    if (musicPlayer.duration) {
        musicProgress.max = musicPlayer.duration;
        musicProgress.value = musicPlayer.currentTime;
    }
});

// musicPlayer.onloadedmetadata = () => {
//     setTimeout(() => {
//       console.log('Duration after delay:', musicPlayer.duration);
//       musicProgress.max = musicPlayer.duration || 0;
//       musicProgress.value = musicPlayer.currentTime
//     }, 200);
//   }

musicProgress.onchange = function() {
    musicPlayer.play()
    musicPlayer.currentTime = musicProgress.value
    musicBtnImg.src = 'img/pause.svg'
}

let number = 0
musicNext.addEventListener('click', () => {
    number++

    // musicPlayer.onloadedmetadata = () => {
    //     setTimeout(() => {
    //       console.log('Duration after delay:', musicPlayer.duration);
    //       musicProgress.max = musicPlayer.duration || 0;
    //       musicProgress.value = musicPlayer.currentTime
    //     }, 200);
    //   }

    musicPlayer.src = songsList[number].src
    const currentSong = Object.keys(musicDict)[number]
    musicThumbnail.src = songsList[number].thumbnail
    musicTitle.textContent = currentSong
    musicDescr.textContent = musicDict[currentSong]

    musicPlayer.load()
    musicPlayer.play()
    musicBtnImg.src = 'img/pause.svg'
})

musicBack.addEventListener('click', () => {
    number --

    // musicPlayer.onloadedmetadata = () => {
    //     setTimeout(() => {
    //       console.log('Duration after delay:', musicPlayer.duration);
    //       musicProgress.max = musicPlayer.duration || 0;
    //       musicProgress.value = musicPlayer.currentTime
    //     }, 200);
    //   }

    musicPlayer.src = songsList[number].src
    const currentSong = Object.keys(musicDict)[number]
    musicThumbnail.src = songsList[number].thumbnail
    musicTitle.textContent = currentSong
    musicDescr.textContent = musicDict[currentSong]
    musicPlayer.load()
    musicPlayer.play()
    musicBtnImg.src = 'img/pause.svg'
})

musicPlayer.addEventListener('ended', () => {
    number++

    // musicPlayer.onloadedmetadata = () => {
    //     setTimeout(() => {
    //       console.log('Duration after delay:', musicPlayer.duration);
    //       musicProgress.max = musicPlayer.duration || 0;
    //       musicProgress.value = musicPlayer.currentTime
    //     }, 200);
    //   }

    musicPlayer.src = songsList[number].src
    const currentSong = Object.keys(musicDict)[number]
    musicThumbnail.src = songsList[number].thumbnail
    musicTitle.textContent = currentSong
    musicDescr.textContent = musicDict[currentSong]
    musicPlayer.load()
    musicPlayer.play()
})

// Show songs playlist
// const musicListBtn = document.querySelector('.music-list-btn')
const musicListBtn = document.querySelector('.music-playlist__artist')
const musicList = document.querySelector('.music__list')
musicListBtn.addEventListener('click', () => {
    if (musicListBtn.classList.contains('no--active')) {
        musicListBtn.classList.remove('no--active')
        musicList.style.display = 'block'
        musicList.style.opacity = '100%'
        musicList.classList.remove('music-list-hidden')
        musicList.classList.add('music-list-displayed')
        // musicList.style.animation = 'music-list-appear .3s ease-in forwards'
    }

    else{
        musicListBtn.classList.add('no--active')
        musicList.style.display = 'none'
        musicList.style.opacity = '0%'
        musicList.classList.add('music-list-hidden')
        musicList.classList.remove('music-list-displayed')
        // musicList.style.animation = 'music-list-disappear .3s ease-in forwards'
    }
})

// Change songs with playlist
const musicItem = musicList.querySelectorAll('.music__item')
musicItem.forEach((change) => {
    change.addEventListener('click', () => {
        const song = songsList.find(s => s.title === change.textContent)
        if(song) {

            // musicPlayer.onloadedmetadata = () => {
            //     setTimeout(() => {
            //       console.log('Duration after delay:', musicPlayer.duration);
            //       musicProgress.max = musicPlayer.duration || 0;
            //       musicProgress.value = musicPlayer.currentTime
            //     }, 200);
            //   }
            
            musicItem.forEach((change) => {
                change.classList.remove('music__item-chosen')
            })

            change.classList.add('music__item-chosen')
            musicPlayer.src = song.src
            console.log(musicTitle.textContent.length)
            
            musicThumbnail.src = song.thumbnail
            musicTitle.textContent = change.dataset.song
            musicDescr.textContent = musicDict[change.dataset.song]
            musicPlayer.load()
            musicPlayer.play()
            musicBtnImg.src = 'img/pause.svg'
        }
        else {
            alert('Произошла ошибка')
        }
    })
})
