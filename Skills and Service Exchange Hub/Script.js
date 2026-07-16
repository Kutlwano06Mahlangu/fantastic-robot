function calculateTotal() {

    /*  ==========================
		Variables
	    ========================== */
   
	
    let rSnackCost = 0;
    let rBevCost = 0;
    let rBraidsCost = 0;
    let rDesignCost = 0;
    let rTutorialCost = 0;

    /*  ==========================
		Snacks
        ========================== */
	let snackPrice = parseFloat(document.getElementById("snack").value);
	let snackQty = parseInt(document.getElementById("snackQty").value);

	rSnackCost = snackPrice * snackQty;
	
	
	
    /*  ==========================
		Beverages
        ========================== */
	
	let beveragePrice = parseFloat(document.getElementById("beverages").value);
	let beverageQty = parseInt(document.getElementById("beverageQty").value);

	rBevCost = beveragePrice * beverageQty;
	
	

    /*  ==========================
		Braids
        ========================== */
	
	let braidPrice = parseFloat(document.getElementById("braidName").value);
	let braidQty = parseInt(document.getElementById("braidQty").value);

	rBraidsCost = braidPrice * braidQty;
	
	

   /*   ==========================
		Graphic Design
		========================== */
	
	let designPrice = parseFloat(document.getElementById("designName").value);
	let designQty = parseInt(document.getElementById("designQty").value);

	rDesignCost = designPrice * designQty;

	

	/*  ==========================
		Tutorials
		========================== */
	
	let tutorialPrice = parseFloat(document.getElementById("tutorialName").value);
	let tutorialQty = parseInt(document.getElementById("tutorialQty").value);

	rTutorialCost = tutorialPrice * tutorialQty;

	
    
	/*  ==========================
		Total Cost
		========================== */

    let rTotalCost =
        rSnackCost +
        rBevCost +
        rBraidsCost +
        rDesignCost +
        rTutorialCost;

	if (rSnackCost > 0) 
	{
		document.getElementById("snackOutput").innerHTML =
		"<b>Snacks</b><br>" +
		"Total: R" + rSnackCost.toFixed(2) +
		"<br>Provider: Katlego" +
		"<br>Bank: FNB" +
		"<br>Account Number: 6100-0001";
	} else
	{	
    document.getElementById("snackOutput").innerHTML = "";
	}

	if (rBevCost > 0)
	{
		document.getElementById("beverageOutput").innerHTML =
		"<b>Beverages</b><br>" +
		"Total: R" + rBevCost.toFixed(2) +
		"<br>Provider: Peter" +
		"<br>Bank: FNB" +
		"<br>Account Number: 6100-00025";
	
	} else 
	{
		document.getElementById("beverageOutput").innerHTML = "";
	}
	
	if (rBraidsCost > 0)
	{
		document.getElementById("braidOutput").innerHTML =
		"<br><b>Braids</b><br>" +
		"Total: R" + rBraidsCost.toFixed(2) +
		"<br>Provider: Reabetswe" +
		"<br>Bank: FNB" +
		"<br>Account Number: 6180-2561";
		
	}else 
	{
		document.getElementById("braidOutput").innerHTML = ""
	}

	if (rDesignCost > 0) 
	{
		document.getElementById("designOutput").innerHTML =
		"<br><b>Graphic Design</b><br>" +
		"Total: R" + rDesignCost.toFixed(2) +
		"<br>Provider: Thabo" +
		"<br>Bank: FNB" +
		"<br>Account Number: 6860-5653";
		
	}else 
	{
		document.getElementById("designOutput").innerHTML = ""
	}
	
	if (rTutorialCost > 0)
	{
		document.getElementById("tutorialOutput").innerHTML =
		"<br><b>Tutorial Session</b><br>" +
		"Total: R" + rTutorialCost.toFixed(2) +
		"<br>Provider: Rearabile" +
		"<br>Bank: FNB" +
		"<br>Account Number: 8652-5632";
	}else 
	{
		document.getElementById("tutorialOutput").innerHTML = ""
	}

	if (rTotalCost > 0) 
	{
		document.getElementById("totalCost").innerHTML =
		"<hr><h2>Grand Total: R" + rTotalCost.toFixed(2) + "</h2>";
	} else 
	{
		document.getElementById("totalCost").innerHTML = "";
	}
	
}