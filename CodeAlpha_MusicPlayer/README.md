# PlayMe — Music Player

A sleek, modern web-based music player with a sophisticated dark theme and elegant gold accents. Built with HTML, CSS, and JavaScript, featuring a curated playlist, intuitive controls, and smooth animations.

## Features

### 🎵 Core Functionality
- **Playlist Management**: Curated collection of 5 tracks with metadata
- **Playback Controls**: Play, pause, previous, and next track navigation
- **Progress Tracking**: Interactive progress bar with click-to-seek functionality
- **Volume Control**: Adjustable volume slider with percentage display
- **Autoplay Toggle**: Enable/disable automatic progression to next track

### 🎨 Visual Design
- **Elegant Dark Theme**: Deep black background with gold accent colors
- **Album Art Display**: Emoji-based album artwork with dynamic backgrounds
- **Visual Equalizer**: Animated bars for currently playing tracks
- **Responsive Layout**: Adapts beautifully to different screen sizes
- **Smooth Animations**: Polished transitions and hover effects

### 💾 Technical Features
- **State Persistence**: Remembers current track, volume, and autoplay settings
- **Audio Preloading**: Efficient loading and buffering of audio files
- **Time Formatting**: Clean MM:SS time display format
- **Error Handling**: Graceful handling of audio loading and playback issues

## Technologies Used

- **HTML5**: Semantic structure with audio element support
- **CSS3**: Custom properties, flexbox, and advanced styling techniques
- **JavaScript (ES6+)**: Modern JavaScript with event handling and DOM manipulation
- **Local Storage API**: Persistent state management

## Tracklist

The player comes pre-loaded with these tracks:

1. **Gehra hua** - Dhurandhar (3:42)
2. **Sapphire** - Ed Sheeran (3:25)
3. **The Nights** - Avicii (4:00)
4. **Faded** - Alan Walker (3:30)
5. **Warriyo - Mortals** (feat. Laura Brehm) - Warriyo (4:20)

## How to Use

1. **Open the Player**: Launch `index.html` in any modern web browser
2. **Browse Playlist**: View all available tracks in the queue panel
3. **Control Playback**:
   - Click ▶️ to play/pause
   - Use ◀️/▶️ for previous/next tracks
   - Click on the progress bar to jump to any position
4. **Adjust Volume**: Use the volume slider to control audio level
5. **Toggle Autoplay**: Click the autoplay switch to enable/disable auto-advancement
6. **Select Tracks**: Click any track in the playlist to start playing it

## Project Structure

```
CodeAlpha_MusicPlayer/
├── index.html          # Main HTML structure
├── style.css          # Styling and visual design
├── script.js          # Player logic and functionality
└── [audio files]      # MP3 files for the tracks
```

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Other modern browsers with HTML5 audio support

## Customization

### Adding New Tracks

To add more songs to the playlist, modify the `tracks` array in `script.js`:

```javascript
const tracks = [
    // existing tracks...
    {
        title: "Your Song Title",
        artist: "Artist Name",
        duration: 240, // in seconds
        emoji: "🎵", // album art emoji
        bg: "#121008", // background color
        file: "your-song-file.mp3"
    }
];
```

### Styling Customization

The design uses CSS custom properties (variables) for easy theming. Key variables in `:root`:

- `--bg`: Main background color
- `--card`: Card background colors
- `--gold`: Primary accent color
- `--text`: Text colors
- `--serif` & `--sans`: Font families

### Audio Files

Place your MP3 files in the same directory as the HTML file, or update the `file` property in the tracks array to point to the correct path.

## Features in Detail

### Playlist Interface
- **Queue Display**: Shows all tracks with numbering
- **Active Track Highlighting**: Current track is visually distinguished
- **Track Metadata**: Title, artist, and duration for each song
- **Click to Play**: Direct track selection from playlist

### Player Controls
- **Central Play Button**: Large, prominent play/pause control
- **Navigation Buttons**: Previous/next with skip-to-start functionality
- **Progress Bar**: Visual representation of playback position
- **Time Display**: Current time and total duration

### Visual Feedback
- **Playing Animation**: Equalizer bars animate during playback
- **Album Art**: Dynamic emoji display with track-specific backgrounds
- **State Indicators**: Visual feedback for autoplay status
- **Hover Effects**: Interactive elements respond to mouse hover

## Development Notes

- **Audio Context**: Uses HTML5 `<audio>` element for reliable cross-browser support
- **State Management**: LocalStorage preserves user preferences between sessions
- **Performance**: Efficient event handling and minimal DOM manipulation
- **Accessibility**: Semantic HTML and keyboard-friendly controls

## License

This project is open source and available under the MIT License.</content>
<parameter name="filePath">c:\New folder\college\CodeAlpha_MusicPlayer\README.md