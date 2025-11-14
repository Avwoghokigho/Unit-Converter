// Read your note on this : convert everything first to standard unit then later convert to final unit

alert("For the best experience, switch to desktop view");

const date = new Date().getFullYear();
console.log(date);
document.getElementById('year').innerText = date;

// To get screens
const lenght = document.getElementById('lenght');
const mass = document.getElementById('mass');
const volume = document.getElementById('volume');
const temp = document.getElementById('temp');
const energy = document.getElementById('energy');
const og = document.getElementById('og');
//to change screens by button click
function viewL(){
    lenght.classList.remove('hide');
    mass.classList.add('hide');
    volume.classList.add('hide');
    temp.classList.add('hide');
    energy.classList.add('hide');
    og.classList.add('hide');
};
function viewM(){
    mass.classList.remove('hide');
    lenght.classList.add('hide');
    volume.classList.add('hide');
    temp.classList.add('hide');
    energy.classList.add('hide');
    og.classList.add('hide');
};
function viewV(){
    volume.classList.remove('hide');
    mass.classList.add('hide');
    lenght.classList.add('hide');
    temp.classList.add('hide');
    energy.classList.add('hide');
    og.classList.add('hide');
};
function viewT(){
    temp.classList.remove('hide');
    mass.classList.add('hide');
    volume.classList.add('hide');
    lenght.classList.add('hide');
    energy.classList.add('hide');
    og.classList.add('hide');
};
function viewE(){
    energy.classList.remove('hide');
    mass.classList.add('hide');
    volume.classList.add('hide');
    temp.classList.add('hide');
    lenght.classList.add('hide');
    og.classList.add('hide');
};

//Actual conversion

//Lenght
const lenghtRates ={
    m: 1,
    km: 1000,
    hm: 100,
    dam: 10,
    dm: 0.1,
    cm: 0.01,
    mm: 0.001,
    micro_metre: 1e-6,
    nM: 1e-9,
    pM: 1e-12,
    in: 0.0254,
    ft: 0.3048,
    yd: 0.9144,
    mi: 1609.344,
    nmi: 1852,
    ftm: 1.8288,
    ch: 20.1168,
    rd: 5.0292,
    lea: 4828.03,
    ft_US: 0.3048006096,
    mi_US: 1609.3472,
    h: 0.1016,
    cubit: 0.4572,
    span: 0.2286,
    passus: 1.48,
    fur: 201.168,
    AU: 1.496e11,
    ly: 9.461e15,
    pc: 3.086e16
};

function convertLenght(){
    const digits = parseFloat(document.getElementById("md").value);
    const alpha = document.getElementById("ma").value;
    const beta = document.getElementById("mb").value;

    if(isNaN(digits)){
        document.getElementById("mr").innerText = "Enter a number";
        return;
    }

    //convert input to meters first
    let valueInMeters = digits * lenghtRates[alpha];

    //convert meters to target unit
    let convertedValue = valueInMeters/lenghtRates[beta];

    document.getElementById("mr").innerText = `${digits} ${alpha} = ${convertedValue.toFixed(3)} ${beta}`;

    console.log(convertedValue);
    if(convertedValue.toFixed(3) == 0.000){
        alert(convertedValue);
        alert(`${digits} ${alpha} = ${convertedValue} ${beta} --------Note: e1 = 10¹`)
    }
    
};

//Mass

const massRates = {
    kg: 1,
    g: 0.001,
    mg: 1e-6,
    microgram: 1e-9,
    ng: 1e-12,
    t: 1000,
    Mg: 1000,
    ct: 0.0002,
    amu: 1.660539e-27,
    oz: 0.0283495,
    lb: 0.45359237,
    st: 6.35029,
    ton_US: 907.18474,
    ton_UK: 1016.04691,
    gr: 0.00006479891,
    slug: 14.5939,
    cwt_US: 45.359237,
    cwt_UK: 50.802345,
    dr: 0.00177185,
    dr_ap: 0.00388793,
    oz_t: 0.0311035,
    lb_t: 0.373242
};

function convertMass(){
    const digits = parseFloat(document.getElementById("kgd").value);
    const alpha = document.getElementById("kga").value;
    const beta = document.getElementById("kgb").value;

    if(isNaN(digits)){
        document.getElementById("kgr").innerText = "Enter a number";
        return;
    }

    //convert input to kilograms first
    let valueInKilograms = digits * massRates[alpha];

    //convert kilorams to target unit
    let convertedValue = valueInKilograms/massRates[beta];

    document.getElementById("kgr").innerText = `${digits} ${alpha} = ${convertedValue.toFixed(3)} ${beta}`;

    console.log(convertedValue);
    if(convertedValue.toFixed(3) == 0.000){
        alert(convertedValue);
        alert(`${digits} ${alpha} = ${convertedValue} ${beta} --------Note: e1 = 10¹`)
    }
};

//Volume

const volumeRates = {
    m3: 1,
    dm3: 0.001,
    cm3: 1e-6,
    mm3: 1e-9,
    km3: 1e9,
    in3: 1.6387e-5,
    ft3: 0.0283168,
    yd3: 0.764555,
    mi3: 4.16818e9,
    microlitre: 1e-9,
    L: 0.001,
    dL: 0.0001,
    cL: 0.00001,
    fl_oz_US: 2.95735e-5,
    fl_oz_UK: 2.84131e-5,
    cup_US: 0.000236588,
    cup_UK: 0.000284131,
    pt_US: 0.000473176,
    pt_UK: 0.000568261,
    qt_US: 0.000946353,
    qt_UK: 0.00113652,
    gal_US: 0.00378541,
    gal_UK: 0.00454609,
    bbl_US: 0.158987,
    bu_US: 0.0352391,
    bu_UK: 0.0363687,
    tbsp_US: 1.47868e-5,
    tsp_US: 4.92892e-6,
    drop: 5e-8,
    Board_Foot: 0.00235974,
    RT: 2.83168
};

function convertVolume(){
    const digits = parseFloat(document.getElementById("vd").value);
    const alpha = document.getElementById("va").value;
    const beta = document.getElementById("vb").value;

    if(isNaN(digits)){
        document.getElementById("vr").innerText = "Enter a number";
        return;
    }

    //convert input to meters-cube first
    let valueInMetersCube = digits * volumeRates[alpha];

    //convert meters-cube to target unit
    let convertedValue = valueInMetersCube/volumeRates[beta];

    document.getElementById("vr").innerText = `${digits} ${alpha} = ${convertedValue.toFixed(3)} ${beta}`;

    console.log(convertedValue);
    if(convertedValue.toFixed(3) == 0.000){
        alert(convertedValue);
        alert(`${digits} ${alpha} = ${convertedValue} ${beta} --------Note: e1 = 10¹`)
    }
    
};

//Energy

const energyRates = {
    J: 1,
    kJ: 1000,
    MJ: 1e6,
    GJ: 1e9,
    erg: 1e-7,
    cal: 4.184,
    kcal: 4184,
    cal15: 4.1855,
    BTU: 1055.06,
    th_US: 105480400,
    th_UK: 105505585,
    ftlb_f: 1.3558179,
    inlb: 0.1129848,
    eV: 1.602176634e-19,
    keV: 1.602176634e-16,
    MeV: 1.602176634e-13,
    GeV: 1.602176634e-10,
    TeV: 1.602176634e-7,
    Wh: 3600,
    kWh: 3.6e6,
    MWh: 3.6e9,
    t_TNT: 4.184e9,
    kt_TNT: 4.184e12,
    Mt_TNT: 4.184e15,
    hph: 2.68452e6,
    thm: 4.1868e6,
    Ly: 41840,
    quad: 1.055e18,
    Ep: 1.956e9,
    Ry: 2.179872e-18
};

function convertEnergy(){
    const digits = parseFloat(document.getElementById("ed").value);
    const alpha = document.getElementById("ea").value;
    const beta = document.getElementById("eb").value;

    if(isNaN(digits)){
        document.getElementById("er").innerText = "Enter a number";
        return;
    }

    //convert input to joules first
    let valueInJoules = digits * energyRates[alpha];

    //convert joules to target unit
    let convertedValue = valueInJoules/energyRates[beta];

    document.getElementById("er").innerText = `${digits} ${alpha} = ${convertedValue.toFixed(3)} ${beta}`;

    console.log(convertedValue);
    if(convertedValue.toFixed(3) == 0.000){
        alert(convertedValue);
        alert(`${digits} ${alpha} = ${convertedValue} ${beta} --------Note: e1 = 10¹`)
    }
    
};

//Temperature

const tempRates = {
    kelvin: {m: 1,c: 0},
    celcius: {m: 1,c: 273.15},
    fahrenheit: {m: 5/9,c: 255.372222},
    rankine: {m: 5/9,c: 0},
    reaumur: {m: 5/4,c: 273.15},
    romer: {m: 40/21,c: 270.988571},
    delisle: {m: -2/3,c: 373.15},
    newton: {m: 100/33,c: 273.15},
};

function convertTemperature(){
    const digits = parseFloat(document.getElementById("kd").value);
    const alpha = document.getElementById("ka").value;
    const beta = document.getElementById("kb").value;

    if(isNaN(digits)){
        document.getElementById("kr").innerText = "Enter a number";
        return;
    }

    //Use general formula to convert one scale to another
    let convertedValue = (tempRates[alpha].m * digits + tempRates[alpha].c - tempRates[beta].c)/tempRates[beta].m;

    document.getElementById("kr").innerText = `${digits} ${alpha} = ${convertedValue.toFixed(3)} ${beta}`;

    console.log(convertedValue);
    if(convertedValue.toFixed(3) == 0.000){
        alert(convertedValue);
        alert(`${digits} ${alpha} = ${convertedValue} ${beta} --------Note: e1 = 10¹`)
    }
};