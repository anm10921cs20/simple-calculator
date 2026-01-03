const display = document.getElementById('display');

function appendvalue(input)
{
    display.value += input
}

function Clear()
{
    display.value = ""
}

function Calculate()
{
    // error handling
    try
    {
           display.value = eval(display.value)
    }catch(err)
    {
        display.value = "Error"
    }
 
}

// complete simple calculator program small login please try this 


// thank you for watching