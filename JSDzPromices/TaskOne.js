
function loadImages()
{
    alert("Завантажено картинки");
}
function loadProducts()
{
    alert("Завантажено продукти");
}
function loadUsers()
{
    alert("Завантажено користувачів");
}

function randomTime(max) 
{
let timer = Math.floor(Math.random() * max);

if(timer = 0)
{
    loadImages(); 
}
if(timer = 1)
{
    loadProducts();
}
if(timer = 2)
{
    loadUsers();   
}
loadImages(); 
loadProducts();
loadUsers(); 
return timer;
}
randomTime(3);