$(document).ready(function(){
   var productInfo = $('#ec-jigsaw-area-orderProduct .xans-order-normallist > .ec-base-prdInfo');
    var productInfoCount = $('#ec-jigsaw-area-orderProduct .xans-order-normallist > .ec-base-prdInfo').length / 2;
    var isMutualProductValid = true;
    var isMutualCheck = true;
    var mutualProductCount = 0;   
    var alertText = "";
    var maxText = "";
    var mutualOrderInputs = $('input[name="onlyMutualOrder"]');
    var mutualOrderValue = $('input[name="onlyMutualOrder"]').val();
    var mutualOrderInputLength = mutualOrderInputs.length;
    var mutualIndex = 0;

    var onlyProductCount = 0;
    var isOnlyProductValid = true;
    var isOnlyCheck = true;
    var isProductTimeValid = true;

    var weightGroupSums = {};
    var weightGroupCounts = {};
    var singleProductWeight = {};

    var isOnlyMutualProductValid = true;

    new_mutualTextChange('.mutual_name', function() { 
        var mutualProductCount2 = 0;
        var mutualNames = [];
        var mutualCounts = [];
        var mutualLimitNames = [];
        var mutualLimits = [];
        var mutualEcCounts = [];

        $(".mutual_name").each(function(){
            var mutualNameLength = $(this).text().length;
            var mutualName = $(this).siblings(".only_name").text();
            var mutualLimitName = $(this).text();
            var mutualCount = $(this).siblings(".pick_name").text();
            var mutualLimit = $(this).siblings(".mutual_limit").text();
            var mutualEcCount = $(this).siblings(".info").find(".prdQnt").text();

            if(mutualNameLength > 0){
                mutualProductCount2++;
                mutualNames.push(mutualName);
                mutualCounts.push(parseInt(mutualCount));  // Parse count as integer
                mutualLimitNames.push(mutualLimitName);
                mutualLimits.push(parseInt(mutualLimit));  // Parse limit as integer
                mutualEcCounts.push(parseInt(mutualEcCount));  // Parse count as integer
            }
        });

        if(mutualProductCount2 == productInfoCount){
            console.log("asdasdadsadsadsasdasdasd");
        }

        if(mutualNames.length > 0) {
            var allSame = mutualNames.every(function(name) {
                return name === mutualNames[0];
            });
            console.log(mutualNames[0]);
            if(mutualNames[0] === "" && mutualNames.length > 1) {
                for(var i = 1; i < mutualNames.length; i++) {
                    if(mutualNames[i] !== "") {
                        mutualNames[0] = mutualNames[i];
                        break;
                    }
                }
            }


            if(allSame) {
                console.log("모든 mutualName 값이 같습니다.");
            } else {
                isOnlyMutualProductValid = false;
                console.log("서로 다른 mutualName 값이 있습니다.");
            }
        }

        // Grouping and summing (mutualCounts * mutualEcCounts) values for mutualLimitNames
        var groupedCounts = mutualLimitNames.reduce(function(acc, name, index) {
            if(!acc[name]) {
                acc[name] = 0;
            }
            acc[name] += mutualCounts[index] * mutualEcCounts[index];
            return acc;
        }, {});

        console.log("Grouped counts:");
        for (var name in groupedCounts) {
            if (groupedCounts.hasOwnProperty(name)) {
                console.log(name + ": " + groupedCounts[name]);
            }
        }

        // Check if groupedCounts exceed mutualLimits
        for (var i = 0; i < mutualLimitNames.length; i++) {
            var mutualLimitName = mutualLimitNames[i];
            var mutualLimit = mutualLimits[i];

            if(groupedCounts[mutualLimitName] > mutualLimit) {
                /*
                alert(mutualLimitName + " 상품은 " + mutualLimit + "개를 초과할 수 없습니다.");
                window.history.back();  
                isOnlyMutualProductValid = false;
                return false; 
                */
                 console.log("불통과");
            } else {
                console.log("통과");
            }
        }

        if(!isOnlyMutualProductValid){
            alert(mutualNames[0] + " 상품은 " + mutualNames[0] + " 이외의 상품과 동시에 구매할 수 없습니다.");
            window.history.back();  
        }

    }); 
});


function new_mutualTextChange(selector, callback) {
    var input = $(selector);
    var oldvalue = input.text();
    setInterval(function(){
        if (input.text()!=oldvalue){
            oldvalue = input.text();
            callback();
        }
    }, 100);
}
