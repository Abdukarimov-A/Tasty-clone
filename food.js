let fastFood = [
    {
        categories: [
            {
                categoriyName: 'Salads',
                categoriyImage: 'https://simple-veganista.com/wp-content/uploads/2012/09/healthy-chopped-vegetable-salad-recipe-3.jpg',
                categoriyPrice: 8
            },
            {
                categoriyName: 'Pizza',
                categoriyImage: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Pizza-3007395.jpg',
                categoriyPrice: 18
            },
            {
                categoriyName: 'Burger',
                categoriyImage: 'https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg',
                categoriyPrice: 12
            },
            {
                categoriyName: 'Drinks',
                categoriyImage: 'https://mestredosdrinks.com/en/wp-content/uploads/2025/08/drinks-everything-drink-lovers-need-to-know-to-make-flavorful-cocktails.jpg',
                categoriyPrice: 4
            },
        ],
        products: [
            {
                productName: 'Salad',
                rating: 5.9,
                description: 'Made with juicy beef burger, cheese...',
                price: 9.20,
                poster: 'https://images.immediate.co.uk/production/volatile/sites/30/2014/05/Epic-summer-salad-hub-2646e6e.jpg',
                discountInPercentage: 30
            },
            {
                productName: 'Burger',
                rating: 7.5,
                description: 'Made with juicy beef burger, cheese...',
                price: 10.70,
                poster: 'https://images.themodernproper.com/production/posts/2016/ClassicCheeseBurger_9.jpg?w=1200&h=1200&q=60&fm=jpg&fit=crop&dm=1749310239&s=463b18fc3bb51dc5d96e866c848527c4',
                discountInPercentage: 10
            },
            {
                productName: 'Potato',
                rating: 5.7,
                description: 'Made with juicy beef burger, cheese...',
                price: 9.40,
                poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbu5PprtD9AsKd4VFjLaVhcpFEsplSqYUSgQndS4iFxA&s',
                discountInPercentage: 15
            },
            {
                productName: 'Potato',
                rating: 4.8,
                description: 'Made with juicy beef burger, cheese...',
                price: 8.50,
                poster: 'https://www.dinneratthezoo.com/wp-content/uploads/2019/12/homemade-french-fries-5.jpg',
                discountInPercentage: 15
            },
            {
                productName: 'Salad',
                rating: 7.8,
                description: 'Made with juicy beef burger, cheese...',
                price: 9.20,
                poster: 'https://images.immediate.co.uk/production/volatile/sites/30/2014/05/Epic-summer-salad-hub-2646e6e.jpg',
                discountInPercentage: 30
            }
        ]
    }
]



// dot natation block notation
// for (let i = 0; i < fastFood[0].products.length; i++){
//     console.log(fastFood[0].products[i].productName)
// }

// fastFood[0].products.forEach(function (product) {
//     console.log(product.productName)
// })

// fastFood[0].products.forEach(product => console.log(product.productName))


// fastFood[0].products.forEach(el => console.log(el.price + '$'))

// let sum = 0
// fastFood[0].products.forEach(el => sum += el.price)
// console.log(sum)

let categoryContainer = document.querySelector('.menu')

fastFood[0].categories.forEach(item => {
    categoryContainer.insertAdjacentHTML('beforeend', `
        <div class="menu-card">
            <img src="${item.categoriyImage}" alt="">
            <div class="menu-card__info">
                <h3>${item.categoriyName}</h3>
                <p>from <span>${item.categoriyPrice}$</span></p>
                <a href="#">Order Now</a>
            </div>
        </div>
        `)
});

let foodsContainer = document.querySelector('.foods__main-div')

fastFood[0].products.forEach(food => {
    let priceUnderDiscount = (food.price - (food.price * food.discountInPercentage / 100)).toFixed(2)
    foodsContainer.insertAdjacentHTML('beforeend', `
            <div class="foods-card">
                <img class="card-poster" src="${food.poster}" alt="">
                <p class="discount">${food.discountInPercentage}%</p>
                <p class="rating"><img src="./img/Star.png" alt="">${food.rating}</p>
                <h4 class="name-of-food">${food.productName}</h4>
                <p class="description">${food.description}</p>
                <p class="old-price">${food.price}$</p>
                <p class="new-price">${priceUnderDiscount}$</p>
            </div>
        `)
})

function search(event){
    let searchValue = event.target.value.toUpperCase()
    foodsContainer.textContent = ''
    fastFood[0].products.filter(food => {
        if(food.productName.toUpperCase().includes(searchValue)){
            let priceUnderDiscount = (food.price - (food.price * food.discountInPercentage / 100)).toFixed(2)
            foodsContainer.insertAdjacentHTML('beforeend', `
                <div class="foods-card">
                    <img class="card-poster" src="${food.poster}" alt="">
                    <p class="discount">${food.discountInPercentage}%</p>
                    <p class="rating"><img src="./img/Star.png" alt="">${food.rating}</p>
                    <h4 class="name-of-food">${food.productName}</h4>
                    <p class="description">${food.description}</p>
                    <p class="old-price">${food.price}$</p>
                    <p class="new-price">${priceUnderDiscount}$</p>
                </div>
                `)
        }
    })
}

let sortCategory = document.querySelector('#sort-category')

sortCategory.addEventListener('change', () => {
    let sortedCategories = [...fastFood[0].categories]
    
    if(sortCategory.value == 'A-Z'){
        sortedCategories.sort((a, b) => a.categoriyName.localeCompare(b.categoriyName))
    }
    else if(sortCategory.value == 'Z-A'){
        sortedCategories.sort((a, b) => b.categoriyName.localeCompare(a.categoriyName))
    }
    else if(sortCategory.value == 'expensive'){
        sortedCategories.sort((a, b) => b.categoriyPrice - a.categoriyPrice)
    }
    else if(sortCategory.value == 'cheap'){
        sortedCategories.sort((a, b) => a.categoriyPrice - b.categoriyPrice)
    }
    
    categoryContainer.innerHTML = ''
    
    sortedCategories.forEach(item => {
        categoryContainer.insertAdjacentHTML('beforeend', `
            <div class="menu-card">
                <img src="${item.categoriyImage}" alt="">
                <div class="menu-card__info">
                    <h3>${item.categoriyName}</h3>
                    <p>from <span>${item.categoriyPrice}$</span></p>
                    <a href="#">Order Now</a>
                </div>
            </div>
        `)
    })
})