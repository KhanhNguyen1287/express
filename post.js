const fetchPosts = async () => {
    const postData = {
        userId : 10000,
        title : "TIÊU ĐỀ BÀI VIẾT",
        body : "NỘI DUNG BÀI VIẾT",
    };
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json ;charset=UTF-8',
            },
            body: JSON.stringify(postData),
        });
        const data = await response.json();
        console.log('Post created successfully:', data);
        const tableBody = document.getElementById('dataBody');
        tableBody.innerHTML += `<tr>
        <td>${data.userId}</td>
            <td>${data.id}</td>
            <td>${data.title}</td>
            <td>${data.body}</td>
        </tr>`
            
    } catch (error) {
        console.error('Error creating post:', error);
    }
};
const buttonApi = document.getElementById("send_api");
buttonApi.addEventListener("click", fetchPosts);
