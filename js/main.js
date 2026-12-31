var fullNameInput = document.getElementById("fullName");
var phoneNumberInput = document.getElementById("phoneNumber");
var emailInput = document.getElementById("emailAddress");
var addresInput = document.getElementById("address")
var groupInput = document.getElementById("group");
var notesInput = document.getElementById("notes");
var isFavourite = document.getElementById("isFavorite");
var isEmergency = document.getElementById("isEmergency");
var imageInput = document.getElementById("photoInput");
var saveButton = document.getElementById("saveContactBtn");
var updateButton = document.getElementById("updateContactBtn");
var contactsRow = document.getElementById("rowData");
var total = document.getElementById("totalContacts");
var allFavorites = document.getElementById("favoritesCount");
var allEmergency = document.getElementById("emergencyCount");
var cancelButton = document.getElementById("cancelBtn");
var favoriteList = document.getElementById("favoritesList");
var emergrncyList = document.getElementById("emergencyList");
var searchInput = document.getElementById("searchInput");
var contactModel = document.getElementById("addContactModal");
var photoForm = document.getElementById("photoinform");
var favIconButton = document.getElementById("favIconButton");
var emergIconButton = document.getElementById("emergIconButton");

var emergencyNum ;
var favouriteNum ;

var nameRegex = /^[A-Z][A-Za-z0-9\u0600-\u06FF ]{2,}$/;

var phoneRegex = /^(010|011|012|015)[0-9]{8}$/;

var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

var addressRegex = /^[A-Za-z0-9\u0600-\u06FF\s,.-]{3,}$/;

if(localStorage.getItem('contacts') !== null)
{
    var contactsList = JSON.parse(localStorage.getItem('contacts')) ;
    total.innerHTML= contactsList.length;
    favouriteNum = Number(localStorage.getItem('allfavs'));
    emergencyNum = Number(localStorage.getItem('allemerg'));

    allFavorites.innerHTML = favouriteNum;
    allEmergency.innerHTML = emergencyNum;
    displayAllContacts();
    displayAllFavorites();
    displayAllEmergency();
}
else
{
    total.innerHTML= 0;
    emergencyNum = 0;
    favouriteNum = 0;
    allFavorites.innerHTML = 0 ;
    allEmergency.innerHTML = 0;    
    var contactsList = [];
}

imageInput.addEventListener("change", function()
{
    if(imageInput.files.length > 0)
    {
        photoForm.innerHTML = `
            <img src="${URL.createObjectURL(imageInput.files[0])}">
        `;
    }
});
// Add function (C)
function addContact()
{
    var isValidate = validate(nameRegex , fullNameInput) && validate(phoneRegex , phoneNumberInput) && 
      validate(emailRegex , emailInput) && validate(addressRegex , addresInput);
  
    if(isValidate)
    {
      if(imageInput.files.length > 0)
      {
      var newContact =
      {
          name : fullNameInput.value,
          phone : phoneNumberInput.value,
          email : emailInput.value,
          address : addresInput.value ,
          group : groupInput.value ,
          notes : notesInput.value,
          favourite : isFavourite.checked,
          emergency : isEmergency.checked ,
          image : imageInput.files[0].name 
      }        
      }
      else
      {
          var newContact =
          {
              name : fullNameInput.value,
              phone : phoneNumberInput.value,
              email : emailInput.value,
              address : addresInput.value ,
              group : groupInput.value ,
              notes : notesInput.value,
              favourite : isFavourite.checked,
              emergency : isEmergency.checked ,
              image :""
          }        
      }

      contactsList.push(newContact);
      if(newContact.favourite === true)
      {
          favouriteNum++;
          displayFavorites(contactsList.length-1);
      }
      if(newContact.emergency === true)
      {
          emergencyNum++;
          displayEmergency(contactsList.length-1);
      }

      total.innerHTML= contactsList.length;  
      allFavorites.innerHTML = favouriteNum;
      allEmergency.innerHTML = emergencyNum;
      displayContact(contactsList.length-1);    
      localStorage.setItem('contacts' , JSON.stringify(contactsList));
      localStorage.setItem('allfavs' , favouriteNum);    
      localStorage.setItem('allemerg' , emergencyNum);

      Swal.fire({
          position: "center",
          icon: "success",
          title: "New content has been saved",
          showConfirmButton: false,
          timer: 1500
      });
      
      
      cancelButton.click();
      clear();
    }

}


// display  function (R)
function displayContact(index)
{
    if(contactsList[index].image === "")
    {
        var profileImg = contactsList[index].name.charAt(0);
    }
    else
    {
        var profileImg = `<img src="./images/${contactsList[index].image}" >`;
    }
    var fav = '';
    var emerg = '';
    
    var isfav = '';
    var isemerg = '';
    
    if(contactsList[index].favourite === true)
    {
        fav =`<i class="fa-solid fa-star text-white bg-warning rounded-circle position-absolute  d-flex justify-content-center align-items-center favIcon"></i>`
        isfav = `<i class="fa-solid fa-star active"></i>`
    }
    else
    {
        isfav = `<i class="fa-regular fa-star "></i>`
    }

    if(contactsList[index].emergency === true)
    {
        emerg =`<i class="fa-solid fa-heart-pulse text-white bg-danger rounded-circle position-absolute  d-flex justify-content-center align-items-center emrgIcon"></i>`
        isemerg = `<i class="fa-solid fa-heart-pulse text-danger"></i>`
    }
    else
    {
        isemerg = `<i class="fa-regular fa-heart"></i>`
    }
    
    var groupTag = "";
    if(contactsList[index].group !== "")
    {
        groupTag =`<span class="tag other">${contactsList[index].group}</span>`
    }
    else
    {
        groupTag =`<span class="tag"></span>`

    }
    contactsRow.innerHTML += `
                    <div class="col-md-6">

                    <div class="contact-card">
                      <div class="contact-header">
                        <div class="contact-avatar  position-relative ">
                         <div class="contact-img">${profileImg}</div>                          
                          ${fav}
                          ${emerg}
                        </div>
                        
                        <div class="contact-info">
                          <h4>${contactsList[index].name}</h4>
                          <div class="contact-detail phone">
                            <i class="fas fa-phone"></i>
                            <span>${contactsList[index].phone}</span>
                          </div>                          
                        </div>
                      </div>
                      <div class="contact-details">

                        <div class="contact-detail email">
                          <i class="fas fa-envelope"></i>
                          <span>${contactsList[index].email}</span>
                        </div>
                        <div class="contact-detail address">
                          <i class="fas fa-map-marker-alt"></i>
                          <span>${contactsList[index].address}</span>
                        </div>
                      </div>
                      <div class="contact-tags">
                        ${groupTag}
                      </div>
                      <div class="contact-actions justify-content-between">
                        <div class="firsticons  d-flex">
                          <a class="contact-action call" title="Call" href="tel:${contactsList[index].phone}">
                            <i class="fas fa-phone"></i>
                          </a>
                          <a class="contact-action email" title="Email" href="mailto:${contactsList[index].email}">
                            <i class="fas fa-envelope"></i>
                          </a>                          
                        </div>
                        <div class="secondicons  d-flex">
                          <button class="contact-action favorite" title="Favorite" id="favIconButton" onclick="controlFavorite(${index})">
                            ${isfav}
                          </button>
                          <button class="contact-action emergency" title="Emergency" id="emergIconButton" onclick="controlEmergency(${index})">
                            ${isemerg}
                          </button>
                          <button class="contact-action edit" title="Edit" id="editBtn" data-bs-toggle="modal" data-bs-target="#addContactModal" onclick="displayBeforeUpdate(${index})">
                            <i class="fa-solid fa-pencil"></i>
                          </button>
                          <button class="contact-action delete" title="Delete" onclick="deleteContact(${index})">
                            <i class="fas fa-trash "></i>
                          </button>
                        </div>

                      </div>
                    </div>

                  </div>`
}
function displayAllContacts()
{
    contactsRow.innerHTML = "";
    for(var i=0 ;i<contactsList.length; i++)
    {
        displayContact(i);
    }
}
//display favorites
function displayFavorites(index)
{
    var firstchar = contactsList[index].name.slice(0,2);
    favoriteList.innerHTML += `<div class="sidebar-contact-card">
            <div class="sidebar-contact-avatar" style="background: #3b82f6">
            ${firstchar}
            </div>
            <div class="sidebar-contact-info">
            <h5>${contactsList[index].name}</h5>
            <p>${contactsList[index].phone}</p>
            </div>
            <button class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
            </button>
        </div>`

}
function displayAllFavorites()
{
    
    for(var i=0 ;i<contactsList.length; i++)
    {
        if(contactsList[i].favourite === true)
        {
            displayFavorites(i);
        }
    }
}
//display All emergency
function displayEmergency(index)
{
    var firstchar = contactsList[index].name.slice(0,2);
    emergrncyList.innerHTML += `<div class="sidebar-contact-card">
            <div class="sidebar-contact-avatar" style="background: #3b82f6">
            ${firstchar}
            </div>
            <div class="sidebar-contact-info">
            <h5>${contactsList[index].name}</h5>
            <p>${contactsList[index].phone}</p>
            </div>
            <button class="sidebar-call-btn favorites-call">
            <i class="fas fa-phone"></i>
            </button>
        </div>`
}
function displayAllEmergency()
{
    
    for(var i=0 ;i<contactsList.length; i++)
    {
        if(contactsList[i].emergency === true)
        {
            displayEmergency(i);
        }
    }
}

// update function (U)

var currentIndex ;
var oldFavourite ;
var oldEmergency ;
function displayBeforeUpdate(index)
{
    //display old data 
    currentIndex = index ;
    oldFavourite = contactsList[currentIndex].favourite;
    oldEmergency = contactsList[currentIndex].emergency;

    fullNameInput.value = contactsList[index].name;
    phoneNumberInput.value = contactsList[index].phone;
    emailInput.value = contactsList[index].email;
    addresInput.value = contactsList[index].address;
    groupInput.value = contactsList[index].group;
    notesInput.value = contactsList[index].notes;
    isFavourite.checked = contactsList[index].favourite;
    isEmergency.checked = contactsList[index].emergency;
    if(contactsList[index].image === "")
    {
        photoForm.innerHTML = `
                <div class="contact-photo-preview" id="photoinform">
                  ${contactsList[index].name.charAt(0).toUpperCase()}
                </div> `
    }
    else
    {
        photoForm.innerHTML = `
                <div class="contact-photo-preview" id="photoinform">
                  <img src="./images/${contactsList[index].image}" >
                </div> 
        `
    }  
   saveButton.classList.add('d-none');
   updateButton.classList.remove('d-none');

}

function updateContact()
{
    contactsList[currentIndex].name = fullNameInput.value ;
    contactsList[currentIndex].phone = phoneNumberInput.value;
    contactsList[currentIndex].email = emailInput.value;
    contactsList[currentIndex].address = addresInput.value;
    contactsList[currentIndex].group = groupInput.value;
    contactsList[currentIndex].notes = notesInput.value;
    contactsList[currentIndex].favourite = isFavourite.checked;
    contactsList[currentIndex].emergency = isEmergency.checked;

    if(imageInput.files.length > 0)
    {
       contactsList[currentIndex].image = imageInput.files[0].name ;
    }

    if(contactsList[currentIndex].image === "")
    {
        photoForm.innerHTML = contactsList[currentIndex].name.charAt(0).toUpperCase() 
               
    }
    else
    {
        
        photoForm.innerHTML = `<img src="./images/${contactsList[currentIndex].image}" >`
    }
    
    if(oldFavourite !== contactsList[currentIndex].favourite)
    {
        if(contactsList[currentIndex].favourite === true)
        {
            favouriteNum++;
        }
        else
        {
            favouriteNum--;
        }
    }

    if(oldEmergency !== contactsList[currentIndex].emergency)
    {
        if(contactsList[currentIndex].emergency === true)
        {
            emergencyNum++;
        }
        else
        {
            emergencyNum--;
        }
    }

    localStorage.setItem('contacts' , JSON.stringify(contactsList));
    localStorage.setItem('allfavs' , favouriteNum);    
    localStorage.setItem('allemerg' , emergencyNum);
    allFavorites.innerHTML = favouriteNum;
    allEmergency.innerHTML = emergencyNum;
    contactsRow.innerHTML ='';
    displayAllContacts();
    favoriteList.innerHTML="";
    displayAllFavorites();
    emergrncyList.innerHTML="";
    displayAllEmergency();

   saveButton.classList.remove('d-none');
   updateButton.classList.add('d-none');

    Swal.fire({
    position: "center",
    icon: "success",
    title: "Content updated successfully",
    showConfirmButton: false,
    timer: 1600
    });
    cancelButton.click();
}

// Delete function (D)
function deleteContact(index)
{

    Swal.fire({
    title: "Are you sure ?",
    text: "You won't be able to revert this content!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it! ❌"
    }).then((result) => {
    if (result.isConfirmed) 
    {

        var deleted_element = contactsList.splice(index , 1);
        if(deleted_element[0].favourite === true)
        {
            favouriteNum--;
        }
        if(deleted_element[0].emergency === true)
        {
            emergencyNum--;
        }        

        total.innerHTML= contactsList.length;
        allFavorites.innerHTML = favouriteNum;
        allEmergency.innerHTML = emergencyNum;
        localStorage.setItem('contacts' , JSON.stringify(contactsList));
        localStorage.setItem('allfavs' , favouriteNum);    
        localStorage.setItem('allemerg' , emergencyNum);
        contactsRow.innerHTML="";
        displayAllContacts();
        favoriteList.innerHTML="";
        displayAllFavorites();
        emergrncyList.innerHTML="";
        displayAllEmergency();
        Swal.fire({
        title: "Deleted!",
        text: "This content has been deleted.",
        icon: "success"
        
    });        
    }
        
    });

}
//search (S)
function searchContacts()
{
  var keyword = searchInput.value;
  contactsRow.innerHTML="";
  for(var i=0 ; i<contactsList.length ;i++)
  {
    if(contactsList[i].name.includes(keyword) || contactsList[i].email.includes(keyword) || contactsList[i].phone.includes(keyword))
    {
        displayContact(i);
    }
  }
}

function controlFavorite(index)
{
  if(contactsList[index].favourite === true)
  {
    contactsList[index].favourite = false ;
    favouriteNum--;

    allFavorites.innerHTML = favouriteNum;
    favoriteList.innerHTML="";
    displayAllFavorites();

    localStorage.setItem('contacts' , JSON.stringify(contactsList));
    localStorage.setItem('allfavs' , favouriteNum);    
    
    contactsRow.innerHTML ='';
    displayAllContacts();
    
    favIconButton.innerHTML =`<i class="fa-regular fa-star "></i>`
  }
  else
  {
    contactsList[index].favourite = true ;
    favouriteNum++;

    allFavorites.innerHTML = favouriteNum;
    favoriteList.innerHTML="";
    displayAllFavorites();

    localStorage.setItem('contacts' , JSON.stringify(contactsList));
    localStorage.setItem('allfavs' , favouriteNum);    
    
    contactsRow.innerHTML ='';
    displayAllContacts();
    
    favIconButton.innerHTML =`<i class="fa-solid fa-star active"></i>`    
  }
}

function controlEmergency(index)
{
  if(contactsList[index].emergency === true)
  {
    contactsList[index].emergency = false ;
    emergencyNum--;

    allEmergency.innerHTML = emergencyNum;
    emergrncyList.innerHTML="";
    displayAllEmergency();

    localStorage.setItem('contacts' , JSON.stringify(contactsList));
    localStorage.setItem('allemerg' , emergencyNum);    
    
    contactsRow.innerHTML ='';
    displayAllContacts();
    
    emergIconButton.innerHTML =`<i class="fa-regular fa-heart"></i>`
  }
  else
  {
    contactsList[index].emergency = true ;
    emergencyNum++;

    allEmergency.innerHTML = emergencyNum;
    emergrncyList.innerHTML="";
    displayAllEmergency();

    localStorage.setItem('contacts' , JSON.stringify(contactsList));
    localStorage.setItem('allemerg' , emergencyNum);    
    
    contactsRow.innerHTML ='';
    displayAllContacts();
    
    emergIconButton.innerHTML =`<i class="fa-solid fa-heart-pulse text-danger"></i>`    
  }
}

function validate(regex , element)
{
  if(regex.test(element.value))
  {
    element.nextElementSibling.classList.add('d-none');
    element.classList.add('is-valid');
    element.classList.remove('is-invalid');
    return true ;
  }
  else
  {
    element.nextElementSibling.classList.remove('d-none');
    element.classList.remove('is-valid');
    element.classList.add('is-invalid');    
    return false ;
  }
}

function clear()
{
    fullNameInput.value = "";
    phoneNumberInput.value = "";
    emailInput.value = "";
    addresInput.value = "";
    groupInput.value = "Other";
    notesInput.value = "";
    isFavourite.checked = false;
    isEmergency.checked = false;

    fullNameInput.classList.remove('is-valid');
    phoneNumberInput.classList.remove('is-valid');
    emailInput.classList.remove('is-valid');
    addresInput.classList.remove('is-valid');

}