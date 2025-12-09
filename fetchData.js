const fetchPosts = async () => {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/');
        const data = await response.json();
        // console.log(data);
        // console.log(data.length);
        const dataBody = document.getElementById('dataBody');
        data.forEach(post => {
            const row = `<tr>
            <td>${post.userId}</td>
            <td>${post.id}</td>
            <td>${post.title}</td>
            <td>${post.body}</td>
            </tr>`;
            dataBody.innerHTML += row;
        })
        
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}
fetchPosts();