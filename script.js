// Content generation logic for YouTube Shorts

class ContentGenerator {
    constructor() {
        this.nicheConfigurations = {
            education: {
                keywords: ['learn', 'study', 'knowledge', 'academic', 'educational', 'tutorial'],
                hashtags: ['#education', '#learning', '#study', '#knowledge', '#tutorial'],
                tone: 'informative and engaging',
                visualStyle: 'clean, academic, professional'
            },
            entertainment: {
                keywords: ['fun', 'funny', 'comedy', 'entertainment', 'viral', 'trending'],
                hashtags: ['#entertainment', '#comedy', '#funny', '#viral', '#trending'],
                tone: 'humorous and entertaining',
                visualStyle: 'vibrant, energetic, eye-catching'
            },
            fitness: {
                keywords: ['workout', 'fitness', 'health', 'exercise', 'gym', 'training'],
                hashtags: ['#fitness', '#workout', '#health', '#exercise', '#gym'],
                tone: 'motivational and energetic',
                visualStyle: 'dynamic, athletic, energetic'
            },
            cooking: {
                keywords: ['recipe', 'cooking', 'food', 'kitchen', 'culinary', 'delicious'],
                hashtags: ['#cooking', '#recipe', '#food', '#kitchen', '#culinary'],
                tone: 'appetizing and instructional',
                visualStyle: 'warm, appetizing, fresh'
            },
            tech: {
                keywords: ['technology', 'tech', 'gadgets', 'innovation', 'digital', 'software'],
                hashtags: ['#technology', '#tech', '#gadgets', '#innovation', '#digital'],
                tone: 'informative and cutting-edge',
                visualStyle: 'sleek, modern, futuristic'
            },
            beauty: {
                keywords: ['beauty', 'makeup', 'skincare', 'fashion', 'glam', 'style'],
                hashtags: ['#beauty', '#makeup', '#skincare', '#fashion', '#style'],
                tone: 'aspirational and glamorous',
                visualStyle: 'elegant, polished, glamorous'
            },
            travel: {
                keywords: ['travel', 'adventure', 'explore', 'destination', 'wanderlust', 'journey'],
                hashtags: ['#travel', '#adventure', '#explore', '#wanderlust', '#destination'],
                tone: 'inspiring and adventurous',
                visualStyle: 'scenic, breathtaking, cinematic'
            },
            business: {
                keywords: ['business', 'entrepreneur', 'success', 'finance', 'career', 'money'],
                hashtags: ['#business', '#entrepreneur', '#success', '#finance', '#career'],
                tone: 'professional and motivational',
                visualStyle: 'corporate, professional, sophisticated'
            },
            gaming: {
                keywords: ['gaming', 'gamer', 'esports', 'video games', 'gaming setup', 'stream'],
                hashtags: ['#gaming', '#gamer', '#esports', '#videogames', '#streaming'],
                tone: 'exciting and competitive',
                visualStyle: 'dynamic, colorful, gaming aesthetic'
            },
            lifestyle: {
                keywords: ['lifestyle', 'wellness', 'self-care', 'balance', 'mindful', 'living'],
                hashtags: ['#lifestyle', '#wellness', '#selfcare', '#balance', '#mindful'],
                tone: 'relatable and inspiring',
                visualStyle: 'natural, authentic, lifestyle'
            },
            diy: {
                keywords: ['diy', 'crafts', 'homemade', 'creative', 'handmade', 'project'],
                hashtags: ['#diy', '#crafts', '#homemade', '#creative', '#handmade'],
                tone: 'creative and instructional',
                visualStyle: 'crafty, handmade, creative'
            },
            pets: {
                keywords: ['pets', 'animals', 'cute', 'adorable', 'pet care', 'furry'],
                hashtags: ['#pets', '#animals', '#cute', '#adorable', '#petcare'],
                tone: 'heartwarming and cute',
                visualStyle: 'cute, adorable, heartwarming'
            },
            science: {
                keywords: ['science', 'research', 'discovery', 'experiment', 'innovation', 'nature'],
                hashtags: ['#science', '#research', '#discovery', '#experiment', '#innovation'],
                tone: 'fascinating and educational',
                visualStyle: 'scientific, experimental, natural'
            },
            general: {
                keywords: ['tips', 'tricks', 'life hacks', 'useful', 'helpful', 'guide'],
                hashtags: ['#tips', '#tricks', '#lifehacks', '#useful', '#helpful'],
                tone: 'helpful and versatile',
                visualStyle: 'versatile, clean, appealing'
            }
        };

        this.styleConfigurations = {
            modern: {
                colors: 'clean colors, minimalist palette',
                lighting: 'bright, natural lighting',
                composition: 'clean composition, balanced layout',
                mood: 'contemporary, fresh'
            },
            cinematic: {
                colors: 'dramatic color grading, rich tones',
                lighting: 'dramatic lighting, film noir style',
                composition: 'cinematic composition, rule of thirds',
                mood: 'dramatic, movie-like'
            },
            vintage: {
                colors: 'sepia tones, faded colors',
                lighting: 'warm, soft lighting',
                composition: 'retro composition, classic framing',
                mood: 'nostalgic, timeless'
            },
            minimalist: {
                colors: 'monochromatic, simple palette',
                lighting: 'soft, diffused lighting',
                composition: 'minimalist composition, negative space',
                mood: 'calm, simple, elegant'
            },
            bold: {
                colors: 'vibrant, saturated colors',
                lighting: 'high contrast lighting',
                composition: 'dynamic composition, bold angles',
                mood: 'energetic, confident'
            },
            elegant: {
                colors: 'sophisticated palette, muted tones',
                lighting: 'soft, elegant lighting',
                composition: 'balanced, refined composition',
                mood: 'sophisticated, refined'
            },
            playful: {
                colors: 'bright, cheerful colors',
                lighting: 'fun, vibrant lighting',
                composition: 'playful composition, fun angles',
                mood: 'fun, cheerful, lighthearted'
            },
            professional: {
                colors: 'corporate colors, professional palette',
                lighting: 'studio lighting, professional setup',
                composition: 'corporate composition, clean layout',
                mood: 'professional, trustworthy'
            },
            artistic: {
                colors: 'artistic color palette, creative tones',
                lighting: 'artistic lighting, creative shadows',
                composition: 'artistic composition, creative framing',
                mood: 'creative, expressive'
            },
            urban: {
                colors: 'urban colors, street style palette',
                lighting: 'street lighting, urban atmosphere',
                composition: 'street style composition, urban framing',
                mood: 'edgy, urban, street'
            },
            nature: {
                colors: 'natural colors, earth tones',
                lighting: 'natural lighting, outdoor atmosphere',
                composition: 'organic composition, natural framing',
                mood: 'organic, natural, serene'
            },
            futuristic: {
                colors: 'futuristic colors, neon accents',
                lighting: 'futuristic lighting, tech atmosphere',
                composition: 'tech composition, innovative framing',
                mood: 'futuristic, innovative, cutting-edge'
            }
        };
        this.scriptTemplates = {
            educational: [
                "Did you know? {fact}",
                "Here's {number} tips for {topic}:",
                "The secret to {topic} is actually quite simple...",
                "Stop doing {bad_habit}. Start doing {good_habit} instead.",
                "{number} things you didn't know about {topic}:"
            ],
            entertainment: [
                "You won't believe what happened when...",
                "This is the most {adjective} thing I've ever seen!",
                "Wait for it... {dramatic_pause}",
                "{number} reasons why {topic} is amazing:",
                "POV: You just discovered {amazing_thing}"
            ],
            tutorial: [
                "Here's how to {action} in just {time}:",
                "The easiest way to {action}:",
                "{number} step guide to {action}:",
                "Want to {action}? Here's what you need:",
                "Master {skill} in {time} with these tips:"
            ]
        };

        this.imagePromptStyles = [
            "cinematic lighting, hyperrealistic, 8k resolution",
            "vibrant colors, ultra detailed, professional photography",
            "minimalist aesthetic, clean composition, soft focus",
            "retro style, vintage film grain, nostalgic atmosphere",
            "modern and clean, contemporary design, sharp details",
            "dramatic shadows, chiaroscuro lighting, moody atmosphere",
            "soft pastel colors, dreamy aesthetic, ethereal lighting",
            "high contrast, bold colors, striking composition",
            "dreamy atmosphere, fantasy elements, magical lighting",
            "professional photography, studio lighting, commercial quality"
        ];

        this.aiImageModels = {
            midjourney: "--ar 9:16 --style raw --v 6.0 --s 250",
            dallE: "highly detailed, professional quality, 4K resolution",
            stableDiffusion: "masterpiece, best quality, ultra-detailed, photorealistic",
            leonardo: "cinematic, dramatic lighting, high contrast, professional"
        };

        this.cameraAngles = [
            "eye-level shot",
            "low angle shot",
            "high angle shot",
            "dutch angle",
            "close-up shot",
            "medium shot",
            "wide shot",
            "extreme close-up",
            "overhead shot",
            "profile view"
        ];

        this.lightingStyles = [
            "golden hour lighting",
            "blue hour lighting",
            "studio lighting",
            "natural lighting",
            "dramatic lighting",
            "soft lighting",
            "hard lighting",
            "backlighting",
            "rim lighting",
            "vintage lighting"
        ];

        this.colorPalettes = [
            "warm color palette, reds and oranges",
            "cool color palette, blues and greens",
            "monochromatic scheme",
            "complementary colors",
            "analogous colors",
            "triadic colors",
            "pastel color palette",
            "vibrant saturated colors",
            "muted tones",
            "neon accents"
        ];

        this.videoPromptStyles = [
            "fast-paced editing, quick cuts, dynamic transitions",
            "smooth transitions, seamless flow, elegant pacing",
            "dramatic zoom effects, cinematic movements",
            "time-lapse sequence, accelerated motion",
            "slow motion moments, detailed focus",
            "quick cuts, energetic rhythm, pulsating beats",
            "dynamic camera movement, fluid motion",
            "stop motion animation, frame-by-frame",
            "split screen effects, simultaneous action",
            "vintage film look, retro aesthetics, grain texture"
        ];

        this.videoFormats = {
            youtubeShorts: "9:16 vertical format, 1080x1920 resolution",
            tiktok: "9:16 vertical, mobile-optimized, 60fps",
            instagramReels: "9:16 vertical, high quality, 30fps",
            cinematic: "21:9 widescreen, film look, 24fps"
        };

        this.videoTransitions = [
            "smooth fade transition",
            "dynamic wipe transition",
            "glitch effect transition",
            "zoom blur transition",
            "spin transition",
            "slide transition",
            "morph transition",
            "particle transition",
            "light leak transition",
            "film burn transition"
        ];

        this.videoEffects = [
            "color grading, cinematic look",
            "motion blur, speed ramping",
            "particle effects, dynamic elements",
            "lens flare, optical effects",
            "depth of field, selective focus",
            "time remapping, speed effects",
            "3D camera tracking",
            "green screen compositing",
            "motion graphics, animated text",
            "sound design, audio synchronization"
        ];
    }

    generateScript(idea, contentType = 'all', niche = 'general', style = 'modern') {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const styleConfig = this.styleConfigurations[style] || this.styleConfigurations.modern;
        const templates = this.scriptTemplates.educational;
        const template = templates[Math.floor(Math.random() * templates.length)];
        
        const scriptVariations = {
            educational: `🎬 **YouTube Shorts Script - ${niche.charAt(0).toUpperCase() + niche.slice(1)} Content**

**Hook (0-2s):** ${template.replace('{fact', this.extractKeyConcept(idea)).replace('{number}', '5').replace('{topic', idea)}

**Main Content (3-15s):**
• Point 1: ${this.generateNicheSpecificPoint(idea, 1, niche)}
• Point 2: ${this.generateNicheSpecificPoint(idea, 2, niche)}
• Point 3: ${this.generateNicheSpecificPoint(idea, 3, niche)}

**Call to Action (16-20s):**
Follow for more ${nicheConfig.keywords[0]} content! 👇

**Hashtags:** #shorts #${idea.toLowerCase().replace(/\s+/g, '')} ${nicheConfig.hashtags.slice(0, 3).join(' ')}`,
            
            entertainment: `🎬 **YouTube Shorts Script - ${niche.charAt(0).toUpperCase() + niche.slice(1)} Entertainment**

**Hook (0-2s):** You won't believe this ${idea} ${nicheConfig.keywords[0]}!

**Main Content (3-15s):**
• First reaction: 😱
• The reveal: ${this.generateNicheSpecificEntertainment(idea, niche)}
• The punchline: ${this.generatePunchline()}

**Call to Action (16-20s):**
Tag someone who needs this ${nicheConfig.keywords[0]}! 😂

**Hashtags:** #shorts #${nicheConfig.keywords[1]} #${idea.toLowerCase().replace(/\s+/g, '')} ${nicheConfig.hashtags.slice(0, 2).join(' ')}`,
            
            tutorial: `🎬 **YouTube Shorts Script - ${niche.charAt(0).toUpperCase() + niche.slice(1)} Tutorial**

**Hook (0-2s):** How to ${idea} in 20 seconds!

**Steps (3-15s):**
1. ${this.generateNicheSpecificStep(idea, 1, niche)}
2. ${this.generateNicheSpecificStep(idea, 2, niche)}
3. ${this.generateNicheSpecificStep(idea, 3, niche)}

**Result (16-20s):**
Perfect ${idea} with ${styleConfig.mood} aesthetic! ✨

**Hashtags:** #shorts #tutorial #${idea.toLowerCase().replace(/\s+/g, '')} ${nicheConfig.hashtags.slice(0, 2).join(' ')}`
        };

        const scriptType = Math.random() > 0.5 ? 'educational' : Math.random() > 0.5 ? 'entertainment' : 'tutorial';
        return scriptVariations[scriptType];
    }

    generateImagePrompts(idea, niche = 'general', style = 'modern') {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const styleConfig = this.styleConfigurations[style] || this.styleConfigurations.modern;
        const prompts = [];
        const numPrompts = 4 + Math.floor(Math.random() * 3);
        
        for (let i = 0; i < numPrompts; i++) {
            const camera = this.cameraAngles[Math.floor(Math.random() * this.cameraAngles.length)];
            const lighting = this.lightingStyles[Math.floor(Math.random() * this.lightingStyles.length)];
            const prompt = this.createNicheStyleImagePrompt(idea, nicheConfig, styleConfig, camera, lighting, i + 1);
            prompts.push(prompt);
        }
        
        return prompts.join('\n\n');
    }

    createNicheStyleImagePrompt(idea, nicheConfig, styleConfig, camera, lighting, index) {
        const modelParams = this.aiImageModels.midjourney;
        
        const promptTemplates = [
            `**Image ${index} - Midjourney Prompt:**
${idea} in ${camera}, ${lighting}, ${nicheConfig.visualStyle}, ${styleConfig.colors}, ${styleConfig.composition}, ${styleConfig.mood} atmosphere, professional photography, ultra detailed, 8k resolution, hyperrealistic, sharp focus, depth of field, commercial quality ${modelParams}`,
            
            `**Image ${index} - DALL-E Prompt:**
A stunning ${idea} scene, ${camera} perspective, ${lighting} illuminating the subject, ${nicheConfig.visualStyle} aesthetic, ${styleConfig.colors}, ${styleConfig.composition}, ${styleConfig.mood} mood, photorealistic, highly detailed, professional photography, 4K resolution, sharp details`,
            
            `**Image ${index} - Stable Diffusion Prompt:**
(masterpiece, best quality, ultra-detailed), ${idea} in ${camera}, ${lighting}, ${nicheConfig.visualStyle}, ${styleConfig.colors}, ${styleConfig.composition}, ${styleConfig.mood} atmosphere, photorealistic, sharp focus, professional photography, 8k resolution, dramatic composition`,
            
            `**Image ${index} - Leonardo AI Prompt:**
${idea} concept, ${camera} angle, ${lighting}, ${nicheConfig.visualStyle} design, ${styleConfig.colors}, ${styleConfig.composition}, ${styleConfig.mood} quality, cinematic lighting, high contrast, professional photography, ultra realistic, detailed textures`,
            
            `**Image ${index} - Cinematic Shot:**
Cinematic ${camera} of ${idea}, ${lighting} creating ${styleConfig.mood} atmosphere, ${nicheConfig.visualStyle} with ${styleConfig.colors}, ${styleConfig.composition}, film still, professional photography, anamorphic lens, color graded, 8k resolution, movie quality`
        ];
        
        return promptTemplates[Math.floor(Math.random() * promptTemplates.length)];
    }

    generateVideoPrompts(idea, niche = 'general', style = 'modern') {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const styleConfig = this.styleConfigurations[style] || this.styleConfigurations.modern;
        const prompts = [];
        const numPrompts = 4 + Math.floor(Math.random() * 3);
        
        for (let i = 0; i < numPrompts; i++) {
            const format = this.videoFormats.youtubeShorts;
            const transition = this.videoTransitions[Math.floor(Math.random() * this.videoTransitions.length)];
            const effect = this.videoEffects[Math.floor(Math.random() * this.videoEffects.length)];
            const prompt = this.createNicheStyleVideoPrompt(idea, nicheConfig, styleConfig, format, transition, effect, i + 1);
            prompts.push(prompt);
        }
        
        return prompts.join('\n\n');
    }

    createNicheStyleVideoPrompt(idea, nicheConfig, styleConfig, format, transition, effect, index) {
        const promptTemplates = [
            `**Scene ${index} - RunwayML Prompt:**
${idea} sequence, ${format}, ${nicheConfig.visualStyle}, ${styleConfig.mood} aesthetic, ${transition}, ${effect}, cinematic quality, high resolution 60fps, professional video production, ${styleConfig.composition}, engaging visuals, vertical video optimized for mobile viewing`,
            
            `**Scene ${index} - Pika Labs Prompt:**
${idea} in motion, ${format}, ${nicheConfig.visualStyle}, ${styleConfig.colors}, smooth ${transition}, ${effect}, cinematic video, 4K quality, professional cinematography, ${styleConfig.composition}, mobile-optimized, engaging content creation`,
            
            `**Scene ${index} - Sora Prompt:**
A dynamic ${idea} video scene, ${format}, ${nicheConfig.visualStyle}, ${styleConfig.mood} mood, elegant ${transition}, ${effect}, ultra-realistic video, 8K resolution, professional film quality, ${styleConfig.composition}, mobile-first design, viral content potential`,
            
            `**Scene ${index} - Gen-2 Prompt:**
${idea} animation sequence, ${format}, ${nicheConfig.visualStyle}, ${styleConfig.colors}, creative ${transition}, ${effect}, high-quality video production, professional editing, ${styleConfig.composition}, mobile optimized, engaging short-form content`,
            
            `**Scene ${index} - Kaiber Prompt:**
${idea} visual story, ${format}, ${nicheConfig.visualStyle}, ${styleConfig.mood} aesthetics, seamless ${transition}, ${effect}, artistic video creation, high resolution, professional quality, ${styleConfig.composition}, mobile-optimized, viral content format`
        ];
        
        return promptTemplates[Math.floor(Math.random() * promptTemplates.length)];
    }

    extractKeyConcept(idea) {
        const words = idea.split(' ');
        if (words.length > 3) {
            return words.slice(0, 3).join(' ') + '...';
        }
        return idea;
    }

    generateNicheSpecificPoint(idea, number, niche) {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const templates = [
            `Key aspect ${number} of ${idea} is essential for ${nicheConfig.keywords[0]}`,
            `When it comes to ${idea}, point ${number} makes all the difference in ${nicheConfig.keywords[1]}`,
            `The ${number}th thing about ${idea} will transform your ${nicheConfig.keywords[2]}`,
            `Here's why ${idea} point ${number} matters most for ${nicheConfig.keywords[0]}`,
            `Don't overlook this ${number}th detail about ${idea} for better ${nicheConfig.keywords[1]}`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    generateNicheSpecificEntertainment(idea, niche) {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const templates = [
            `this ${idea} ${nicheConfig.keywords[0]} is absolutely mind-blowing`,
            `the way this ${idea} ${nicheConfig.keywords[1]} works is hilarious`,
            `you've been doing ${idea} ${nicheConfig.keywords[2]} wrong your whole life`,
            `this ${idea} ${nicheConfig.keywords[0]} hack changed everything`,
            `the ${nicheConfig.keywords[1]} community is going crazy over this ${idea}`
        ];
        return templates[Math.floor(Math.random() * templates.length)];
    }

    generateNicheSpecificStep(idea, number, niche) {
        const nicheConfig = this.nicheConfigurations[niche] || this.nicheConfigurations.general;
        const verbs = ['Start with', 'Add', 'Mix', 'Apply', 'Finish with'];
        const verb = verbs[Math.min(number - 1, verbs.length - 1)];
        return `${verb} ${idea} step ${number} - perfect for ${nicheConfig.keywords[0]}`;
    }

    generatePunchline() {
        const punchlines = [
            "And that's how you do it! 😂",
            "Mind = Blown! 🤯",
            "You're welcome! 😉",
            "Game changer! 🔥",
            "Try it and thank me later! 💪"
        ];
        return punchlines[Math.floor(Math.random() * punchlines.length)];
    }

    generateStep(idea, number) {
        const verbs = ['Start with', 'Add', 'Mix', 'Apply', 'Finish with'];
        const verb = verbs[Math.min(number - 1, verbs.length - 1)];
        return `${verb} ${idea} step ${number} - quick and easy`;
    }
}

// Initialize the content generator
const generator = new ContentGenerator();

// Main function to generate content
function generateContent() {
    const idea = document.getElementById('ideaInput').value.trim();
    const contentType = document.getElementById('contentType').value;
    const niche = document.getElementById('nicheSelect').value;
    const style = document.getElementById('styleSelect').value;
    
    if (!idea) {
        showNotification('Please enter an idea first!', 'error');
        return;
    }

    // Show loading state
    showLoading();
    
    // Simulate API call delay
    setTimeout(() => {
        const results = generateContentForIdea(idea, contentType, niche, style);
        displayResults(results, contentType);
        hideLoading();
    }, 1500);
}

function generateContentForIdea(idea, contentType, niche, style) {
    const results = {};
    
    if (contentType === 'all' || contentType === 'script') {
        results.script = generator.generateScript(idea, contentType, niche, style);
    }
    
    if (contentType === 'all' || contentType === 'image') {
        results.imagePrompts = generator.generateImagePrompts(idea, niche, style);
    }
    
    if (contentType === 'all' || contentType === 'video') {
        results.videoPrompts = generator.generateVideoPrompts(idea, niche, style);
    }
    
    return results;
}

function displayResults(results, contentType) {
    // Hide empty state
    document.getElementById('emptyState').classList.add('hidden');
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.classList.remove('hidden');
    
    // Reset all sections
    document.getElementById('scriptSection').style.display = 'none';
    document.getElementById('imageSection').style.display = 'none';
    document.getElementById('videoSection').style.display = 'none';
    
    // Display script
    if (results.script) {
        document.getElementById('scriptOutput').textContent = results.script;
        document.getElementById('scriptSection').style.display = 'block';
    }
    
    // Display image prompts
    if (results.imagePrompts) {
        document.getElementById('imageOutput').textContent = results.imagePrompts;
        document.getElementById('imageSection').style.display = 'block';
    }
    
    // Display video prompts
    if (results.videoPrompts) {
        document.getElementById('videoOutput').textContent = results.videoPrompts;
        document.getElementById('videoSection').style.display = 'block';
    }
}

function showLoading() {
    document.getElementById('loadingState').classList.remove('hidden');
    document.getElementById('resultsSection').classList.add('hidden');
}

function hideLoading() {
    document.getElementById('loadingState').classList.add('hidden');
}

function copyToClipboard(elementId) {
    const element = document.getElementById(elementId);
    const text = element.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        showNotification('Copied to clipboard!', 'success');
    }).catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showNotification('Copied to clipboard!', 'success');
    });
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-medium z-50 fade-in ${
        type === 'success' ? 'bg-green-500' : 
        type === 'error' ? 'bg-red-500' : 
        'bg-blue-500'
    }`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add enter key support for textarea
document.getElementById('ideaInput').addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.ctrlKey) {
        generateContent();
    }
});

// Add some example ideas on load
window.addEventListener('load', function() {
    const examples = [
        "5 morning routine hacks",
        "quick workout tips",
        "healthy snack ideas",
        "study techniques",
        "productivity shortcuts"
    ];
    
    const randomExample = examples[Math.floor(Math.random() * examples.length)];
    document.getElementById('ideaInput').placeholder = `Try: "${randomExample}" or enter your own idea...`;
});
