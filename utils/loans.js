console.log("Loans");


async function get_emi(emi_details) {

    p = emi_details.p;
    n = emi_details.n;
    r = emi_details.r / (12 * 100);

    emi = (p * r * Math.pow(1 + r, n)) / [Math.pow(1 + r, n) - 1], 0
    console.log(" P :: " + p)
    console.log(" R :: " + r)
    console.log(" N :: " + n)
    console.log("caliculatione EMI :: " + emi)
    return emi;
}


// loan_details = {
//     "p": 3000000,
//     "n": 180,
//     "r": 8,
//     "strt_dt": "01/02/2022",
//     "end_dt": "01/02/2022",
//     "emi_type": "fixed_prnce" // diminishing, //fixed_prnce //regular
//     , "emi_round_add": false
//     , "add_int_dcml_at_end_in": false
//     , "strt_mnth_id": 3
//     , "strt_yr_id": 2022
// };
emi_list = []
async function get_emis(loan_details, callback) {

    emi = await get_emi(loan_details);
    data = {
        pd_prnce_at: 0,
        pd_int_at: 0,
        otstg_prnce_at: loan_details.p,
        otstg_int_at: 0,
        tl_otstg_at: 0,
        int_on_otstg_at: 0,
        dcml_at: 0.0,
        crnt_emi: 0,
        emi_mnth_id: loan_details.strt_mnth_id,
        emi_yr_id: loan_details.strt_yr_id
    }

    emi_decimal = parseFloat((emi - Math.round(emi)).toFixed(2));
    data.dcml_at = emi_decimal;
    if (loan_details.emi_type == "fixed_prnce") {
        data.pd_prnce_at = Math.ceil(loan_details.p / loan_details.n);
        console.log("data.pd_prnce_at :: " + data.pd_prnce_at)
    }

    emi = Math.round(emi)
    console.log("==>Index   -  Principal Paid -  Interest Paid - Outstanding Princ  - Outstanding INT - Outstanding Loan Balance- INT On Outstanding - EMI - Decimal")
    data.tl_otstg_at = Math.round(data.otstg_prnce_at + data.otstg_int_at);
    data.int_on_otstg_at = data.tl_otstg_at * loan_details.r / (12 * 100)
    data.int_on_otstg_at = Math.round(data.int_on_otstg_at)
    data.crnt_emi = emi
    // console.log("0  "+data.pd_prnce_at+" "+data.pd_int_at+" "+data.otstg_prnce_at+" "+data.otstg_int_at+" "+data.tl_otstg_at+" "+data.int_on_otstg_at+" "+data.crnt_emi+" "+data.dcml_at);
    for (i = 0; i < loan_details.n + 1; i++) {
        if (i == loan_details.n && data.otstg_prnce_at > 0) { // Last EMI
            console.log("Last EMI")
            data.crnt_emi = data.crnt_emi + data.otstg_prnce_at;
            console.log("data.crnt_emi ::" + data.crnt_emi)
            if (loan_details.emi_type != "fixed_prnce")
                data.pd_prnce_at = data.pd_prnce_at + data.otstg_prnce_at;
            if (loan_details.add_int_dcml_at_end_in == true)
                data.crnt_emi = Math.round(data.crnt_emi + data.dcml_at);
            data.otstg_prnce_at = 0;
            data.tl_otstg_at = data.otstg_int_at;

        }
        if (loan_details.emi_type == "fixed_prnce") {
            data.crnt_emi = data.pd_prnce_at + data.pd_int_at;
            if (loan_details.add_int_dcml_at_end_in == true)
                data.crnt_emi = Math.round(data.crnt_emi + data.dcml_at);
        }
        // console.log(i)
        // console.log(i+" "+data.emi_mnth_id+" "+data.emi_yr_id+" "+((i == 0) ? 0 : data.pd_prnce_at)+" "+data.pd_int_at+" "+data.otstg_prnce_at+" "+data.otstg_int_at+" "+data.tl_otstg_at+" "+data.int_on_otstg_at+" "+data.crnt_emi+" "+data.dcml_at);
        emi_list.push({
            "emi_id": i
            , "emi_mnth_id": data.emi_mnth_id
            , "emi_yr_id": data.emi_yr_id
            , "pd_prnce_at": ((i == 0) ? 0 : data.pd_prnce_at), "pd_int_at": data.pd_int_at, "otstg_prnce_at": data.otstg_prnce_at, "otstg_int_at": data.otstg_int_at, "tl_otstg_at": data.tl_otstg_at, "int_on_otstg_at": data.int_on_otstg_at, "emi_at": data.crnt_emi, "dcml_at": data.dcml_at
        })

        data.emi_mnth_id = data.emi_mnth_id + 1;
        if (data.emi_mnth_id == 13) {
            data.emi_mnth_id = 1
            data.emi_yr_id++;
        }
        if (i == loan_details.n) {
            callback();
            break;
        }
        data.dcml_at = parseFloat((data.dcml_at + emi_decimal).toFixed(2));
        if (loan_details.emi_round_add == true)
            if (data.dcml_at < 1) {
                data.crnt_emi = emi
            } else {
                data.crnt_emi = emi + 1;
                data.dcml_at = parseFloat((data.dcml_at - 1).toFixed(2));
            }

        if (data.tl_otstg_at + data.int_on_otstg_at == emi) { // If current EMI complets the loan
            data.crnt_emi = data.tl_otstg_at;
            data.pd_int_at = Math.round(data.otstg_int_at + data.int_on_otstg_at);
            if (loan_details.emi_type != "fixed_prnce")
                data.pd_prnce_at = data.crnt_emi - (data.otstg_int_at + data.int_on_otstg_at);
            data.otstg_int_at = 0;
            data.otstg_prnce_at = 0;

        } else if (data.tl_otstg_at + data.int_on_otstg_at < data.crnt_emi) { // If current EMI complets the loan and outstanding amount is les than standard EMI
            data.crnt_emi = data.tl_otstg_at;
            data.pd_int_at = data.otstg_int_at + data.int_on_otstg_at;
            if (loan_details.emi_type != "fixed_prnce")
                data.pd_prnce_at = data.crnt_emi - (data.otstg_int_at + data.int_on_otstg_at);
            data.otstg_int_at = 0;
            data.otstg_prnce_at = 0;

        } else {
            data.pd_int_at = data.int_on_otstg_at;
            if (loan_details.emi_type != "fixed_prnce")
                data.pd_prnce_at = (data.crnt_emi > data.pd_int_at) ? data.crnt_emi - data.pd_int_at : data.crnt_emi;
            data.otstg_int_at = (data.crnt_emi > data.pd_int_at) ? 0 : data.pd_int_at - data.crnt_emi;
            data.otstg_prnce_at = Math.round(data.otstg_prnce_at - data.pd_prnce_at);
        }

        data.tl_otstg_at = Math.round(data.otstg_prnce_at + data.otstg_int_at);
        data.int_on_otstg_at = data.tl_otstg_at * loan_details.r / (12 * 100)
        data.int_on_otstg_at = Math.round(data.int_on_otstg_at)

        if (data.tl_otstg_at + data.int_on_otstg_at < data.crnt_emi) {
            data.int_on_otstg_at = 0;
        }

    }
    //return emi_list;

}

// emis = get_emis();

exports.getEmiList = (loan_details, cb) => {
    emi_list = [];
    get_emis(loan_details, () => {
        console.log("emi_list length ::" + emi_list.length);
        var int_sm = 0;
        if (loan_details.emi_type == "fixed_prnce")
            for (i = 0; i < emi_list.length; i++) {
                int_sm = int_sm + emi_list[i].pd_int_at;
                if ((i + 1) % 12 == 0) {
                    for (k = i - 11; k < i + 1; k++) {
                        emi_list[k].pd_int_at = Math.round(int_sm / 12);
                        emi_list[k].emi_at = emi_list[k].pd_prnce_at + emi_list[k].pd_int_at;
                        emi_list[k].otstg_int_at = emi_list[k].int_on_otstg_at + emi_list[k].otstg_int_at - emi_list[k].pd_int_at;
                    }
                    console.log(" Interest :: " + Math.round(int_sm / 12))
                    int_sm = 0;
                }
            }

        for (i = 0; i < emi_list.length; i++) {
            console.log(emi_list[i].emi_id + " - " + emi_list[i].emi_mnth_id + " - " + emi_list[i].emi_yr_id + " - " + emi_list[i].pd_prnce_at + " - " + emi_list[i].pd_int_at + " - " + emi_list[i].otstg_prnce_at + " - " + emi_list[i].otstg_int_at + " - " + emi_list[i].tl_otstg_at + " - " + emi_list[i].int_on_otstg_at + " - " + emi_list[i].emi_at + " - " + emi_list[i].dcml_at)
        }
        cb(emi_list)
    });
}




var months = [{ mnth_nm: 'January', mnth_id: 1 }, { mnth_nm: 'February', mnth_id: 2 }, { mnth_nm: 'March', mnth_id: 3 }, { mnth_nm: 'April', mnth_id: 4 },
{ mnth_nm: 'May', mnth_id: 5 }, { mnth_nm: 'June', mnth_id: 6 }, { mnth_nm: 'July', mnth_id: 7 }, { mnth_nm: 'August', mnth_id: 8 },
{ mnth_nm: 'September', mnth_id: 9 }, { mnth_nm: 'October', mnth_id: 10 }, { mnth_nm: 'November', mnth_id: 11 }, { mnth_nm: 'December', mnth_id: 12 }];



// async function calculateEMI(loanDetails, callback) {
//     const principal = loanDetails.p;
//     const annualInterestRate = loanDetails.r;
//     const tenureMonths = loanDetails.n;

//     if (principal <= 0 || annualInterestRate <= 0 || tenureMonths <= 0) {
//         callback(new Error('Invalid loan details'), null);
//         return;
//     }

//     const monthlyInterestRate = annualInterestRate / 12 / 100;
//     const emi = principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, tenureMonths) / (Math.pow(1 + monthlyInterestRate, tenureMonths) - 1);
//     const emiRounded = Math.round(emi);
//     const emiDetails = await calculateEMIDetails(principal, monthlyInterestRate, emi, tenureMonths, loanDetails);
//     console.log(emiDetails, 'emiDetails');

//     callback(null, { emi: emiRounded, emiDetails });
// }

// async function calculateEMIDetails(principal, monthlyInterestRate, emi, tenureMonths, loanDetails) {
//     let outstandingBalance = principal;
//     let currentYear = loanDetails.strt_yr_id;
//     let currentMonth = 0;
//     if(loanDetails['emi_strt_upcmng_mnth'] == true)
//     {
//         currentMonth =  loanDetails.strt_mnth_id + 1;
//     }
//     else{
//         currentMonth =  loanDetails.strt_mnth_id;
//     }

//     let emi_list = [];

//     for (let month = 1; month <= tenureMonths; month++) {
//         const interestPayment = outstandingBalance * monthlyInterestRate;
//         const principalPayment = emi - interestPayment;
//         outstandingBalance -= principalPayment;

//         const year = currentYear + Math.floor((currentMonth + month - 1) / 12);
//         const monthInYear = (currentMonth + month - 1) % 12 + 1;
//         if(loanDetails['emi_round_add'] == true)
//         {
//             emi_list.push({
//                 emi_id: month,
//                 year: year,
//                 month: monthInYear,
//                 principal: Math.round(principalPayment),
//                 prncl_crtn_dff_in_paise : Number((principalPayment - Math.trunc(principalPayment)).toFixed(2)) ,
//                 interest: Math.round(interestPayment),
//                 emi: Math.round(emi),
//                 outstandingBalance: Math.round(outstandingBalance),
//             });
//         }
//         else{
//             emi_list.push({
//                 emi_id: month,
//                 year: year,
//                 month: monthInYear,
//                 principal:  parseFloat((principalPayment).toFixed(2)),
//                 interest:  parseFloat((interestPayment).toFixed(2)),
//                 emi: parseFloat((emi).toFixed(2)),
//                 outstandingBalance: parseFloat((outstandingBalance).toFixed(2)),
//             });
//         }

//     }

//     console.log(emi_list, 'emi_list');
//     if(loanDetails['emi_crctn'] == 'last_emi')
//     {
//         let ttl_prncpl_at = 0;
//         let ttl_prncpl_at_dff = 0;
//         let ttl_intrst = 0;
//         emi_list.filter((p)=>{
//             ttl_prncpl_at += p['principal'];
//             ttl_intrst += p['interest'];
//         })
//         ttl_prncpl_at_dff = loanDetails['p'] - ttl_prncpl_at;
//         emi_list[emi_list.length - 1]['principal'] = emi_list[emi_list.length - 1]['principal'] + ttl_prncpl_at_dff;
//     }
//     return emi_list;
// }


// exports.apBcLnEMi = (loan_details, cb) => {
//     calculateEMI(loan_details, (err, result) => {
//         if (err) {
//             return cb(err);
//         }
//         console.log(result, 'trinadh')
//         let emi_list = result.emiDetails;
//         let sno = 0

//         emi_list.forEach((k) => {
//             sno += 1;  // Increment sno
//             k['sno'] = sno;
//             k['mnth_nm'] = months[k['month'] - 1]['mnth_nm'];  // Assuming `months` is a predefined array
//         })




//         cb(emi_list);
//     });
// };







async function calculateEMI(loanDetails, callback) {
    let principal = loanDetails.p;
    const annualInterestRate = loanDetails.r;
    const tenureMonths = loanDetails.n;
    let startYear = loanDetails.strt_yr_id;
    // let startMonth = loanDetails.strt_mnth_id;

    if(loanDetails['emi_strt_upcmng_mnth'] == true) {
        startMonth =  loanDetails.strt_mnth_id + 1;
    }
    else{
        startMonth =  loanDetails.strt_mnth_id;
    }



    if (principal <= 0 || annualInterestRate <= 0 || tenureMonths <= 0) {
        callback(new Error('Invalid loan details'), null);
        return;
    }

    let emiDetails = [];
    let monthlyInterestRate = annualInterestRate / 12 / 100; 
    let principalInstallment = principal / tenureMonths; 

    let totalInterestOutstanding = 0;

    for (let month = 1; month <= tenureMonths; month++) {
        let interestInstallment = (principal * monthlyInterestRate); 
        totalInterestOutstanding += interestInstallment;
        principal -= principalInstallment;
    }
    principal = loanDetails.p;

    for (let month = 1; month <= tenureMonths; month++) {
        let interestInstallment = (principal * monthlyInterestRate) 
        let totalEMI = principalInstallment + interestInstallment; 
        totalInterestOutstanding -= interestInstallment; 
        let currentMonth = (startMonth + month - 1) % 12 || 12;
        let currentYear = startYear + Math.floor((startMonth + month - 1) / 12); 

        if (currentMonth === 12 && startMonth !== 12) {
            currentYear--;
        }

        emiDetails.push({
            month: month,
            year: currentYear,
            displayMonth: currentMonth,
            principal: principalInstallment.toFixed(2),
            interest: interestInstallment.toFixed(2),
            emi: totalEMI.toFixed(2),
            outstandingBalance: (principal - principalInstallment).toFixed(2),
            outstandingInterest: totalInterestOutstanding.toFixed(2),
        });

      
        principal -= principalInstallment;
    }

    callback(null, emiDetails); 
}







exports.apBcLnEMi = (loan_details, cb) => {
    calculateEMI(loan_details, (err, result) => {

        if (err) {
            return cb(err);
        }
        // console.log(result, 'trinadh')
        let emi_list = result;
        let sno = 0
        
        emi_list.forEach((k) => {
            sno += 1;  // Increment sno
            k['sno'] = sno;
            k['mnth_nm'] = months[k.displayMonth - 1].mnth_nm;
        })
       
        cb(emi_list);
    });
};






// error

// async function calculateEMI(loanDetails, callback) {
//     let principal = loanDetails.p;
//     const annualInterestRate = loanDetails.r;
//     const tenureMonths = loanDetails.n;
//     let startYear = loanDetails.strt_yr_id;
//     let startMonth = loanDetails.strt_mnth_id;

//     if (principal <= 0 || annualInterestRate <= 0 || tenureMonths <= 0) {
//         callback(new Error('Invalid loan details'), null);
//         return;
//     }

//     let emiDetails = [];
//     let monthlyInterestRate = annualInterestRate / 12 / 100; 
//     let principalInstallment = principal / tenureMonths; 

//     let totalInterestOutstanding = 0;

//     for (let month = 1; month <= tenureMonths; month++) {
//         let interestInstallment = (principal * monthlyInterestRate); 
//         totalInterestOutstanding += interestInstallment;
//         principal -= principalInstallment;
//     }

//     principal = loanDetails.p;

//     for (let month = 1; month <= tenureMonths; month++) {
//         let interestInstallment = (principal * monthlyInterestRate); 
//         let totalEMI = principalInstallment + interestInstallment; 
//         totalInterestOutstanding -= interestInstallment; 

      
//         let currentMonth = (startMonth + month - 1) % 12 || 12;
//         let currentYear = startYear + Math.floor((startMonth + month - 1) / 12);
        

     
//         if (currentMonth === 12 && startMonth !== 12) {
//             currentYear--;
//         }


//         let emiDate = new Date(currentYear, currentMonth - 1, 1); 
//         let formattedEMIDate = emiDate.toISOString().split('T')[0];; 


//         console.log(formattedEMIDate,'ttttttt')

//         // Storing details for the current month and year
//         emiDetails.push({
//             month: month,
//             year: currentYear,
//             displayMonth: currentMonth,
//             startDate: formattedEMIDate,
//             principal: principalInstallment.toFixed(2),
//             interest: interestInstallment.toFixed(2),
//             emi: totalEMI.toFixed(2),
//             outstandingBalance: (principal - principalInstallment).toFixed(2),
//             outstandingInterest: totalInterestOutstanding.toFixed(2),
//         });

//         principal -= principalInstallment;
//     }
//     console.log(emiDetails,'emiDetailsemiDetailsemiDetails')

//     callback(null, emiDetails); 
// }