export function generateMockScript(formData) {
    return {
        videoTitle: `Video about ${formData.topic || 'your topic'}`,
        scenes: Array.from({ length: 3 }, (_, i) => ({
            sceneNumber: i + 1,
            content: `Scene ${i + 1}: This is content about ${formData.topic || 'the topic'} in ${formData.imageStyle || 'default'} style.`,
            imagePrompt: `A ${formData.imageStyle || 'cinematic'} style image of ${formData.topic || 'something'} for a ${formData.duration || 'short'} video`
        })),
        tags: [formData.topic, formData.imageStyle, 'video', 'script'].filter(Boolean)
    };
}
