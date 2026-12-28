function hasClass(element, className){
    return (' ' + element.className + ' ').indexOf(' ' + className+ ' ') > -1;
};

function toggleClassAll(element, handler, className){
    var _handler = document.querySelector(handler);
    document.querySelectorAll(handler).forEach(function(item){
        item.addEventListener('click', function(){
            var _element = item.parentNode;
            if ( hasClass( _element, className ) ) {
                _element.classList.remove( className );
            } else {
                _element.classList.add( className );
            }
        })
    })
};

function findElements(element, findElement){
    var resultElements = [];
    document.querySelectorAll(element).forEach(function(item){
        var findElementList = item.querySelectorAll(findElement);
        findElementList = Array.prototype.slice.call(findElementList);
        resultElements = resultElements.concat(findElementList);
    })
    return resultElements;
};

function setAttributeAll(elements, name, value){
    elements.forEach(function(item){
        item.setAttribute(name, value);
    })
};

function setTooltipEvent(){
    var input = findElements('.eTooltip', 'input');
    input.forEach(function(item){
        item.addEventListener('focusin', function(event){
            var targetName = returnTargetName(event.target);
            targetName.nextElementSibling.style.display = 'block'
        });
        item.addEventListener('focusout', function(event){
            var targetName = returnTargetName(event.target);
            targetName.nextElementSibling.style.display = 'none'
        });
    });
}

function returnTargetName(_this){
    var ePlacename = _this.parentElement.getAttribute("class");
    var targetName;
    if(ePlacename == "ePlaceholder"){
        targetName = _this.parentElement;
    }else{
        targetName = _this;
    }
    return targetName;
}

window.addEventListener('load', function(){
    if (document.querySelector('.eTooltip')){
        setAttributeAll(findElements('.eTooltip', '.btnClose'),'tabIndex','-1');
        setTooltipEvent();
    }
    if (document.querySelector('div.eToggle')){
        toggleClassAll(false, 'div.eToggle .title', 'selected');
    }
});