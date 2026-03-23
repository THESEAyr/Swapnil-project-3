# न्यू त्रिमूर्ती स्टील फर्निचर (New Trimurti Steel Furniture)

This is a modern, professional, and mobile-friendly Marathi website for a furniture business.

## Features
- Premium Dark + Gold theme
- Fully responsive design
- WhatsApp integration
- Google Maps location
- Product showcase

## Deployment on Netlify

To deploy this website on Netlify, follow these steps:

1.  **Connect to GitHub/GitLab/Bitbucket**: Push this code to a repository.
2.  **Create a New Site on Netlify**: Select your repository.
3.  **Build Settings**:
    - **Build Command**: `npm run build`
    - **Publish Directory**: `dist`
4.  **Environment Variables**:
    - Go to **Site Settings > Build & Deploy > Environment > Environment variables**.
    - Add `GEMINI_API_KEY` if you plan to use AI features (though this landing page is currently static).
5.  **Deploy**: Click "Deploy site".

The `netlify.toml` file included in this project handles the build configuration and redirects automatically.
