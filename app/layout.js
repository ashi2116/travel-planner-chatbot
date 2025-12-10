import './globals.css'

export const metadata = {
  title: 'AI Travel Planner Chatbot | Smart Trip Planning Assistant',
  description: 'Intelligent AI-powered travel planning assistant with itinerary generation, hotel recommendations, and real-time travel information',
  keywords: 'travel planner, AI chatbot, trip planning, itinerary generator, travel assistant',
  authors: [{ name: 'Ashi Sugandhi' }],
  creator: 'Ashi Sugandhi',
  openGraph: {
    title: 'AI Travel Planner Chatbot',
    description: 'Plan your perfect trip with AI assistance',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  )
}