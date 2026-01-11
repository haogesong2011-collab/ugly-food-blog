// Add smooth scrolling behavior
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-in animation for the blog post
    const blogPost = document.querySelector('.blog-post');
    if (blogPost) {
        blogPost.style.opacity = '0';
        blogPost.style.transform = 'translateY(20px)';
        blogPost.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        
        setTimeout(() => {
            blogPost.style.opacity = '1';
            blogPost.style.transform = 'translateY(0)';
        }, 100);
    }

    // Add image lazy loading effect
    const postImage = document.querySelector('.post-image img');
    if (postImage) {
        postImage.addEventListener('load', function() {
            this.style.opacity = '0';
            this.style.transition = 'opacity 0.5s ease';
            setTimeout(() => {
                this.style.opacity = '1';
            }, 50);
        });
    }
});
