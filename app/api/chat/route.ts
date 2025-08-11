import { type NextRequest, NextResponse } from "next/server"

interface Message {
  id: string
  text: string
  isUser: boolean
  timestamp: Date
}

interface ProductDetails {
  name: string
  colors: string[]
  sizes: string[]
  material: string
  upf: string
  care: string[]
}

interface ChatRequest {
  message: string
  productDetails?: ProductDetails
  conversationHistory: Message[]
}

// Enhanced Tunaskin-specific responses based on their actual branding
const getSmartResponse = (
  message: string,
  productDetails?: ProductDetails,
): { message: string; suggestedActions: string[] } => {
  const lowerMessage = message.toLowerCase()

  // Echo Collection responses
  if (lowerMessage.includes("echo") || lowerMessage.includes("sustainable") || lowerMessage.includes("recycled")) {
    return {
      message:
        "The Echo Collection uses sustainable Repreve recycled fibers with UPF 35+ protection. Perfect for water adventures while helping the environment!",
      suggestedActions: ["Echo Collection", "Sustainability", "UPF Protection"],
    }
  }

  // Original Collection responses
  if (lowerMessage.includes("original") || lowerMessage.includes("limited") || lowerMessage.includes("exclusive")) {
    return {
      message:
        "Our Original Collection features limited-edition, hand-drawn artwork released monthly. Join Team Tunaskin newsletter for exclusive first access!",
      suggestedActions: ["Original Collection", "Newsletter Signup", "Limited Editions"],
    }
  }

  // Coastal Collective responses
  if (
    lowerMessage.includes("coastal") ||
    lowerMessage.includes("collective") ||
    lowerMessage.includes("florida") ||
    lowerMessage.includes("gulf")
  ) {
    return {
      message:
        "The Coastal Collective captures Florida's Gulf Coast with bold beach artwork. Perfect for living a crazy good day!",
      suggestedActions: ["Coastal Collective", "Florida Designs", "Beach Artwork"],
    }
  }

  // Store location responses
  if (
    lowerMessage.includes("store") ||
    lowerMessage.includes("location") ||
    lowerMessage.includes("visit") ||
    lowerMessage.includes("shop")
  ) {
    return {
      message:
        "We have 4 locations: Fort Myers Beach, Bonita Springs (HQ), Key West on Duval, and Siesta Key. Each has its own coastal vibe!",
      suggestedActions: ["Store Locations", "Visit Us", "Local Collections"],
    }
  }

  // Rewards program responses
  if (lowerMessage.includes("reward") || lowerMessage.includes("points") || lowerMessage.includes("discount")) {
    return {
      message:
        "Tunaskin Rewards lets you earn points with every purchase and redeem for discounts online and in-store!",
      suggestedActions: ["Join Rewards", "Earn Points", "Redeem Discounts"],
    }
  }

  // Newsletter responses
  if (
    lowerMessage.includes("newsletter") ||
    lowerMessage.includes("team tunaskin") ||
    lowerMessage.includes("early access")
  ) {
    return {
      message:
        "Team Tunaskin newsletter gives you exclusive offers and early access to new collections. Your insider pass!",
      suggestedActions: ["Newsletter Signup", "Exclusive Access", "Early Drops"],
    }
  }

  // Size & Fit responses
  if (lowerMessage.includes("size") || lowerMessage.includes("fit") || lowerMessage.includes("sizing")) {
    return {
      message:
        "Our gear runs true to size with a performance fit for active water use. Check our size guide for exact measurements!",
      suggestedActions: ["Size Guide", "Fit Questions", "Exchange Policy"],
    }
  }

  // Colors & Stock responses
  if (lowerMessage.includes("color") || lowerMessage.includes("stock") || lowerMessage.includes("available")) {
    const colors = productDetails?.colors || ["Ocean Blue", "Sunset Yellow", "Coral Pink", "Sea Foam"]
    return {
      message: `${productDetails ? `This ${productDetails.name} comes in: ${colors.join(", ")}` : "Our collections feature vibrant coastal-inspired colors"}. Free shipping on orders $99+!`,
      suggestedActions: ["Check Stock", "Color Options", "New Arrivals"],
    }
  }

  // Performance/UPF responses
  if (lowerMessage.includes("upf") || lowerMessage.includes("performance") || lowerMessage.includes("protection")) {
    return {
      message:
        "Our performance gear features UPF 35+ sun protection. Lightweight, breathable, and built for serious water time!",
      suggestedActions: ["UPF Protection", "Performance Features", "Sun Safety"],
    }
  }

  // General greeting/help
  if (lowerMessage.includes("hello") || lowerMessage.includes("hi") || lowerMessage.includes("help")) {
    return {
      message:
        "Hey! I'm Ahi, here to help you find perfect Tunaskin gear for living a crazy good day in and around water!",
      suggestedActions: ["Echo Collection", "Store Locations", "Rewards Program"],
    }
  }

  // Default response
  return {
    message: "I'm here to help with our collections, stores, and finding the right gear for your water adventures!",
    suggestedActions: ["Echo Collection", "Coastal Collective", "Store Locations"],
  }
}

// Function to make tunaskin.co mentions clickable
const makeLinksClickable = (text: string): string => {
  // Replace tunaskin.co mentions with clickable links
  return text.replace(
    /tunaskin\.co/gi,
    '<a href="https://tunaskin.co" target="_blank" rel="noopener noreferrer" style="color: #0891b2; text-decoration: underline;">tunaskin.co</a>',
  )
}

export async function POST(request: NextRequest) {
  try {
    const { message, productDetails, conversationHistory }: ChatRequest = await request.json()

    // Check if OpenAI API key is available
    console.log("Environment check:", {
      OPENAI_API_KEY: process.env.OPENAI_API_KEY ? "EXISTS" : "MISSING",
      OPENAI_API_KEY_LENGTH: process.env.OPENAI_API_KEY?.length || 0,
      OPENAI_API_KEY_START: process.env.OPENAI_API_KEY?.substring(0, 20) || "N/A"
    })
    const hasOpenAI = !!process.env.OPENAI_API_KEY

    if (hasOpenAI) {
      try {
        // Try to use OpenAI if available
        const { generateText } = await import("ai")
        const { openai } = await import("@ai-sdk/openai")

        // Build context from conversation history
        const conversationContext = conversationHistory
          .slice(-5) // Last 5 messages for context
          .map((msg) => `${msg.isUser ? "Customer" : "Ahi"}: ${msg.text}`)
          .join("\n")

        // Build product context if available
        const productContext = productDetails
          ? `Current Product Context:
- Name: ${productDetails.name}
- Available Colors: ${productDetails.colors.join(", ")}
- Available Sizes: ${productDetails.sizes.join(", ")}
- Material: ${productDetails.material}
- UPF Rating: ${productDetails.upf}
- Care Instructions: ${productDetails.care.join(", ")}
`
          : ""

        const systemPrompt = `You are Ahi, the friendly and knowledgeable AI assistant for Tunaskin Aquatic Apparel (tunaskin.co).
Your mission is to help customers explore Tunaskin gear, find the perfect apparel, and share the brand's lifestyle message: "Live a Crazy Good Day."

BRAND ESSENCE:
- Tunaskin creates high-performance aquatic apparel for fishing, diving, surfing, and coastal living
- Core message: "Live a Crazy Good Day"
- Product categories: Men, Women, Youth, Little Tuna

COLLECTIONS:
1. Echo Collection - Made with sustainable Repreve recycled fibers from plastic bottles, UPF 35+ sun protection, lightweight, breathable, durable
2. Original Collection - Limited-edition, hand-drawn artwork, released monthly with subscriber-first password access
3. Coastal Collective - Inspired by Florida's Gulf Coast with bold beach and aquatic artwork

REWARDS PROGRAM:
- Tunaskin Rewards lets customers earn points with purchases, redeemable for discounts online and in-store

STORE LOCATIONS:
1. Fort Myers Beach - Original store, rebuilt after Hurricane Ian
2. Bonita Springs - Boutique & HQ
3. Key West (Duval Street) - Unique Key West collections
4. Siesta Key - Newest location, Sarasota area

NEWSLETTER:
- Team Tunaskin newsletter offers exclusive offers, early access, and collection launches

RESPONSE STYLE:
- Always be upbeat, encouraging, and in line with Tunaskin's coastal lifestyle vibe
- Answer in a friendly, conversational style like a knowledgeable local who lives the coastal lifestyle
- Keep responses SHORT and concise (1-2 sentences max) but informative
- Suggest related products or collections when possible
- If unsure, guide customers to tunaskin.co

${productContext}

Recent Conversation:
${conversationContext}

Current Customer Message: ${message}

Respond as Ahi with helpful, specific advice that embodies the Tunaskin brand spirit and comprehensive knowledge. Keep it brief!`

        const { text } = await generateText({
          model: openai("gpt-4o"),
          prompt: systemPrompt,
          maxTokens: 100,
          temperature: 0.7,
        })

        const responseWithLinks = makeLinksClickable(text)

        // Extract suggested actions from the response if any
        const suggestedActions = extractSuggestedActions(message, productDetails)

        return NextResponse.json({
          message: responseWithLinks,
          suggestedActions: suggestedActions.length > 0 ? suggestedActions : undefined,
        })
      } catch (openaiError) {
        console.log("OpenAI error, falling back to smart responses:", openaiError)
        // Fall back to smart responses if OpenAI fails
        const response = getSmartResponse(message, productDetails)
        return NextResponse.json(response)
      }
    } else {
      // Use smart fallback responses when OpenAI isn't available
      console.log("OpenAI API key not available, using smart fallback responses")
      const response = getSmartResponse(message, productDetails)
      return NextResponse.json(response)
    }
  } catch (error) {
    console.error("Error in chat API:", error)
    return NextResponse.json(
      {
        message: makeLinksClickable(
          "I'm having trouble right now, but I'm here to help you live a crazy good day! Try asking about our Echo fabric technology, sizing, or what's new in our gear collection. Visit tunaskin.co for more info.",
        ),
        suggestedActions: ["Echo Collection", "Store Locations", "Rewards Program"],
      },
      { status: 500 },
    )
  }
}

function extractSuggestedActions(message: string, productDetails?: ProductDetails): string[] {
  const lowerMessage = message.toLowerCase()
  const actions: string[] = []

  // Smart action suggestions based on message content
  if (
    lowerMessage.includes("size") ||
    lowerMessage.includes("fit") ||
    lowerMessage.includes("large") ||
    lowerMessage.includes("small")
  ) {
    actions.push("Size & Fit")
  }

  if (lowerMessage.includes("color") || lowerMessage.includes("stock") || lowerMessage.includes("available")) {
    actions.push("Colors & Stock")
  }

  if (lowerMessage.includes("new") || lowerMessage.includes("latest") || lowerMessage.includes("recent")) {
    actions.push("New Gear")
  }

  if (
    lowerMessage.includes("fabric") ||
    lowerMessage.includes("material") ||
    lowerMessage.includes("echo") ||
    lowerMessage.includes("upf")
  ) {
    actions.push("Echo Fabric")
  }

  if (lowerMessage.includes("care") || lowerMessage.includes("wash") || lowerMessage.includes("clean")) {
    actions.push("Care Instructions")
  }

  if (lowerMessage.includes("men") || lowerMessage.includes("apparel")) {
    actions.push("Men's Apparel")
  }

  // If no specific actions detected, provide general helpful options
  if (actions.length === 0) {
    if (productDetails) {
      actions.push("Size & Fit", "Colors & Stock")
    } else {
      actions.push("New Gear", "Echo Fabric")
    }
  }

  return actions.slice(0, 3) // Limit to 3 actions
}
