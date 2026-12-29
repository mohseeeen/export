/**
 * ایجاد ماژول اصلی برنامه Scopo
 */
angular.module("scopoApp", []);
function bxController($scope, $timeout) {
    $scope.ingredienti = [
        {
            ingrediente: "Water",
            transation: "آب",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 0,
            h2o: 100,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Whole Milk 3.5% Fat",
            transation: "شیر کامل با ۳٫۵٪ چربی",
            zuccheri: 4.74,
            grassi: 3.45,
            proteine: 3.13,
            altrisolidi: 0.83,
            totalesolidi: 12.14,
            h2o: 87.86,
            pac: 4.74,
            pod: 0.76,
            euro: 120000,
            calorie: 65,
            msnf: 8.69,
            lactose: 4.74,
            fibers: 0,
            polioli: 0,
            satfat: 2,
            salt: 0,
            totcarbo: 4.74,
            sugars: 4.74,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Whole Milk",
            transation: "شیر کامل",
            zuccheri: 4.73,
            grassi: 3.6,
            proteine: 3.12,
            altrisolidi: 0.82,
            totalesolidi: 12.28,
            h2o: 87.72,
            pac: 4.73,
            pod: 0.76,
            euro: 0,
            calorie: 0,
            msnf: 8.68,
            lactose: 4.73,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "U.S. Whole Milk",
            transation: "شیر کامل آمریکایی",
            zuccheri: 4.75,
            grassi: 3.2,
            proteine: 3.14,
            altrisolidi: 0.83,
            totalesolidi: 11.91,
            h2o: 88.09,
            pac: 4.75,
            pod: 0.76,
            euro: 0,
            calorie: 0,
            msnf: 8.71,
            lactose: 4.75,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Milk2%",
            transation: "شیر ۲٪ چربی",
            zuccheri: 4.81,
            grassi: 2,
            proteine: 3.18,
            altrisolidi: 0.84,
            totalesolidi: 10.82,
            h2o: 89.18,
            pac: 4.81,
            pod: 0.77,
            euro: 0,
            calorie: 0,
            msnf: 8.82,
            lactose: 4.81,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Sweetened Condensed Milk",
            transation: "شیر تغلیظ‌شده شیرین‌شده",
            zuccheri: 54.4,
            grassi: 8.7,
            proteine: 7.91,
            altrisolidi: 1.47,
            totalesolidi: 72.8,
            h2o: 27.2,
            pac: 54.4,
            pod: 44.32,
            euro: 0,
            calorie: 0,
            msnf: 62.31,
            lactose: 12,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.32,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Low-Fat Milk",
            transation: "شیر کم‌چرب",
            zuccheri: 4.86,
            grassi: 1,
            proteine: 3.21,
            altrisolidi: 0.85,
            totalesolidi: 9.92,
            h2o: 90.08,
            pac: 4.86,
            pod: 0.78,
            euro: 0,
            calorie: 0,
            msnf: 8.91,
            lactose: 4.86,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cream 33",
            transation: "خامه ۳۳٪ چربی",
            zuccheri: 3.29,
            grassi: 33,
            proteine: 2.17,
            altrisolidi: 0.57,
            totalesolidi: 39.03,
            h2o: 60.97,
            pac: 3.29,
            pod: 0.53,
            euro: 0,
            calorie: 0,
            msnf: 6.03,
            lactose: 3.29,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Heavy Whipping Cream",
            transation: "خامه پرچرب مخصوص هم‌زدن",
            zuccheri: 3.14,
            grassi: 36,
            proteine: 2.07,
            altrisolidi: 0.55,
            totalesolidi: 41.76,
            h2o: 58.24,
            pac: 3.14,
            pod: 0.5,
            euro: 0,
            calorie: 0,
            msnf: 5.76,
            lactose: 3.14,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Whipped Cream",
            transation: "خامه زده‌شده",
            zuccheri: 3.19,
            grassi: 35,
            proteine: 2.11,
            altrisolidi: 0.56,
            totalesolidi: 40.85,
            h2o: 59.15,
            pac: 3.19,
            pod: 0.51,
            euro: 0,
            calorie: 0,
            msnf: 5.85,
            lactose: 3.19,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Sour Cream",
            transation: "خامه ترش",
            zuccheri: 4.32,
            grassi: 12,
            proteine: 2.85,
            altrisolidi: 0.75,
            totalesolidi: 19.92,
            h2o: 80.08,
            pac: 4.32,
            pod: 0.69,
            euro: 0,
            calorie: 0,
            msnf: 7.92,
            lactose: 4.32,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Skimmed Milk Powder",
            transation: "شیر خشک بدون چربی",
            zuccheri: 52.87,
            grassi: 1,
            proteine: 34.92,
            altrisolidi: 9.22,
            totalesolidi: 98.01,
            h2o: 1.99,
            pac: 52.9,
            pod: 8.5,
            euro: 800000,
            calorie: 0,
            msnf: 97,
            lactose: 52.87,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Whole Milk Powder",
            transation: "شیر خشک کامل",
            zuccheri: 36.5,
            grassi: 28.2,
            proteine: 25.7,
            altrisolidi: 5.2,
            totalesolidi: 96.5,
            h2o: 3.5,
            pac: 36.5,
            pod: 5.84,
            euro: 0,
            calorie: 0,
            msnf: 69,
            lactose: 36.5,
            fibers: 0,
            polioli: 0,
            satfat: 0.9,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cream 40%",
            transation: "خامه ۴۰٪ چربی",
            zuccheri: 3,
            grassi: 40,
            proteine: 2.1,
            altrisolidi: 0,
            totalesolidi: 45.1,
            h2o: 54.9,
            pac: 3,
            pod: 0.48,
            euro: 0,
            calorie: 0,
            msnf: 5.1,
            lactose: 3,
            fibers: 0,
            polioli: 0,
            satfat: 0.1,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cream Cheese",
            transation: "پنیر خامه‌ای",
            zuccheri: 3.76,
            grassi: 34.4,
            proteine: 6.15,
            altrisolidi: 2.29,
            totalesolidi: 47.4,
            h2o: 52.6,
            pac: 3.76,
            pod: 0.6,
            euro: 0,
            calorie: 0,
            msnf: 12.2,
            lactose: 3.76,
            fibers: 0,
            polioli: 0,
            satfat: 0.8,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Butter",
            transation: "کره",
            zuccheri: 0.87,
            grassi: 82.2,
            proteine: 0.58,
            altrisolidi: 0.15,
            totalesolidi: 85.13,
            h2o: 14.87,
            pac: 0.87,
            pod: 0.14,
            euro: 0,
            calorie: 0,
            msnf: 1.6,
            lactose: 0.87,
            fibers: 0,
            polioli: 0,
            satfat: 1.33,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Mascarpone",
            transation: "ماسکارپونه",
            zuccheri: 0,
            grassi: 50,
            proteine: 7.14,
            altrisolidi: 0,
            totalesolidi: 57.23,
            h2o: 42.77,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 416,
            msnf: 7.14,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.09,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Light Whipping Cream",
            transation: "خامه کم‌چرب مخصوص هم‌زدن",
            zuccheri: 3.43,
            grassi: 30,
            proteine: 2.27,
            altrisolidi: 0.6,
            totalesolidi: 36.3,
            h2o: 63.7,
            pac: 3.43,
            pod: 0.55,
            euro: 0,
            calorie: 0,
            msnf: 6.3,
            lactose: 3.43,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Heavy Cream",
            transation: "خامه پرچرب",
            zuccheri: 3.14,
            grassi: 36,
            proteine: 2.07,
            altrisolidi: 0.55,
            totalesolidi: 41.76,
            h2o: 58.24,
            pac: 3.14,
            pod: 0.5,
            euro: 0,
            calorie: 0,
            msnf: 5.76,
            lactose: 3.14,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Ghee",
            transation: "روغن حیوانی (گھی)",
            zuccheri: 0,
            grassi: 100,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Yogurt",
            transation: "ماست",
            zuccheri: null,
            grassi: 3.5,
            proteine: null,
            altrisolidi: null,
            totalesolidi: null,
            h2o: 88,
            pac: 5.2,
            pod: null,
            euro: null,
            calorie: 61,
            msnf: 8.5,
            lactose: 4.3,
            fibers: null,
            polioli: null,
            satfat: null,
            salt: null,
            totcarbo: null,
            sugars: null,
            stabiliser: null,
        },
        {
            ingrediente: "Egg white",
            transation: "سفیده تخم‌مرغ",
            zuccheri: 0.71,
            grassi: 0.17,
            proteine: 10.9,
            altrisolidi: 0.2,
            totalesolidi: 12.4,
            h2o: 87.6,
            pac: 0.71,
            pod: 0.71,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.42,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Egg yolk",
            transation: "زرده تخم‌مرغ",
            zuccheri: 0.56,
            grassi: 26.5,
            proteine: 15.9,
            altrisolidi: 4.62,
            totalesolidi: 47.7,
            h2o: 52.3,
            pac: 0.56,
            pod: 0.56,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.12,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Egg whole",
            transation: "تخم‌مرغ کامل",
            zuccheri: 0.37,
            grassi: 9.51,
            proteine: 12.6,
            altrisolidi: 0.96,
            totalesolidi: 23.8,
            h2o: 76.2,
            pac: 0.7,
            pod: 0.28,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.36,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Sucrose",
            transation: "ساکاروز",
            zuccheri: 100,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 100,
            pod: 100,
            euro: 160000,
            calorie: 392,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Sugar",
            transation: "شکر",
            zuccheri: 100,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 100,
            pod: 100,
            euro: 0,
            calorie: 392,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Inulin",
            transation: "اینولین",
            zuccheri: 8,
            grassi: 0,
            proteine: 0,
            altrisolidi: 87.8,
            totalesolidi: 96,
            h2o: 4,
            pac: 65,
            pod: 10,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.2,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Fructose",
            transation: "فروکتوز",
            zuccheri: 100,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 190,
            pod: 170,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Dextrose",
            transation: "دکستروز",
            zuccheri: 92,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 92,
            h2o: 8,
            pac: 175,
            pod: 71,
            euro: 400000,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Erytritol",
            transation: "اریتریتول",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 280,
            pod: 70,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Sorbitol",
            transation: "سوربیتول",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 187.9,
            pod: 60,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Muscovado sugar, light",
            transation: "شکر موسکووادو روشن",
            zuccheri: 98,
            grassi: 0,
            proteine: 1,
            altrisolidi: 0,
            totalesolidi: 99,
            h2o: 1,
            pac: 98,
            pod: 98,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Stevia",
            transation: "استویا",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 3000,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Maltodextrin 19DE",
            transation: "مالتودکسترین 19",
            zuccheri: 95,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 95,
            h2o: 5,
            pac: 23,
            pod: 9,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lactose",
            transation: "لاکتوز",
            zuccheri: 100,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 100,
            pod: 16,
            euro: 0,
            calorie: 0,
            msnf: 100,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Trehalose",
            transation: "ترهالوز",
            zuccheri: 96,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 96,
            h2o: 4,
            pac: 100,
            pod: 45,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Allulose",
            transation: "آلولوز",
            zuccheri: 100,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 190,
            pod: 70,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Xylitol",
            transation: "زایلیتول",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 225,
            pod: 100,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Invert sugar",
            transation: "شکر اینورت",
            zuccheri: 72.5,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 72.5,
            h2o: 27.5,
            pac: 150,
            pod: 100,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Honey",
            transation: "عسل",
            zuccheri: 80,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 80,
            h2o: 20,
            pac: 150,
            pod: 130,
            euro: 0,
            calorie: 304,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose powder 30 DE",
            transation: "پودر گلوکز ۳۰ DE",
            zuccheri: 95,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 95,
            h2o: 5,
            pac: 56,
            pod: 24,
            euro: 400000,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose powder 40 DE",
            transation: "پودر گلوکز ۴۰ DE",
            zuccheri: 95,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 95,
            h2o: 5,
            pac: 78,
            pod: 34,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose syrup DE60",
            transation: "شربت گلوکز DE60",
            zuccheri: 23,
            grassi: 0,
            proteine: 0,
            altrisolidi: 57,
            totalesolidi: 80,
            h2o: 20,
            pac: 115,
            pod: 62,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose syrup 40DE",
            transation: "شربت گلوکز ۴۰ DE",
            zuccheri: 22,
            grassi: 0,
            proteine: 0,
            altrisolidi: 58,
            totalesolidi: 80,
            h2o: 20,
            pac: 80,
            pod: 50,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose syrup",
            transation: "شربت گلوکز",
            zuccheri: 23,
            grassi: 0,
            proteine: 0,
            altrisolidi: 57,
            totalesolidi: 80,
            h2o: 20,
            pac: 80,
            pod: 48,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Glucose powder 20 DE",
            transation: "پودر گلوکز ۲۰ DE",
            zuccheri: 95,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 95,
            h2o: 5,
            pac: 37,
            pod: 16,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lambda Carrageenan - E407",
            transation: "کاراگینان لامبدا - E407",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Guar gum - E412",
            transation: "صمغ گوار - E412",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Locust bean gum - E410",
            transation: "صمغ دانه خرنوب - E410",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Xanthan gum - E415",
            transation: "صمغ زانتان - E415",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Carboxymethyl Cellulose - E466",
            transation: "کربوکسی‌ متیل سلولز",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Stabilizer",
            transation: "استابلایزر",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 100,
        },
        {
            ingrediente: "Vanilla pod 1g/pod",
            transation: "غلاف وانیل ۱ گرم/هر غلاف",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Vanilla extract",
            transation: "عصاره وانیل",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 35,
            h2o: 65,
            pac: 259,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Hazelnut paste",
            transation: "خمیر فندق",
            zuccheri: 0,
            grassi: 65,
            proteine: 0,
            altrisolidi: 35,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Pistachio paste",
            transation: "خمیر پسته",
            zuccheri: 0,
            grassi: 50,
            proteine: 0,
            altrisolidi: 50,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Peanut paste",
            transation: "خمیر بادام‌زمینی",
            zuccheri: 0,
            grassi: 50,
            proteine: 0,
            altrisolidi: 50,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Walnut paste",
            transation: "خمیر گردو",
            zuccheri: 0,
            grassi: 60,
            proteine: 0,
            altrisolidi: 40,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Pine nut paste",
            transation: "خمیر مغز کاج",
            zuccheri: 0,
            grassi: 62,
            proteine: 0,
            altrisolidi: 38,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Almond paste",
            transation: "خمیر بادام",
            zuccheri: 4.43,
            grassi: 55.5,
            proteine: 21,
            altrisolidi: 17.41,
            totalesolidi: 98.36,
            h2o: 1.64,
            pac: 4.45,
            pod: 4.38,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.02,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Nougat paste",
            transation: "خمیر نوقا",
            zuccheri: 40,
            grassi: 35,
            proteine: 0,
            altrisolidi: 25,
            totalesolidi: 100,
            h2o: 0,
            pac: 40,
            pod: 40,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Nutella",
            transation: "نوتلا",
            zuccheri: 55,
            grassi: 30,
            proteine: 0,
            altrisolidi: 15,
            totalesolidi: 100,
            h2o: 0,
            pac: 55,
            pod: 55,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cashew milk",
            transation: "شیر بادام هندی",
            zuccheri: 0.42,
            grassi: 4.17,
            proteine: 1.67,
            altrisolidi: 2.5,
            totalesolidi: 8.77,
            h2o: 91.23,
            pac: 0.42,
            pod: 0.42,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.01,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Salt",
            transation: "نمک",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 100,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Coconut milk",
            transation: "شیر نارگیل",
            zuccheri: 3.34,
            grassi: 23.8,
            proteine: 2.29,
            altrisolidi: 2.93,
            totalesolidi: 32.4,
            h2o: 67.6,
            pac: 3.34,
            pod: 3.34,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.04,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Citric acid",
            transation: "اسید سیتریک",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 178.17,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Polydextrose",
            transation: "پلی‌دکستروز",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 60,
            pod: 10,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Malic acid",
            transation: "اسید مالیک",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Almond milk",
            transation: "شیر بادام",
            zuccheri: 0.81,
            grassi: 0.96,
            proteine: 0.4,
            altrisolidi: 1.15,
            totalesolidi: 3.5,
            h2o: 96.5,
            pac: 0.81,
            pod: 0.81,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.18,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Milk Chocolate 40%",
            transation: "شکلات شیری ۴۰٪",
            zuccheri: 45,
            grassi: 40,
            proteine: 7,
            altrisolidi: 6.4,
            totalesolidi: 98.4,
            h2o: 1.6,
            pac: 35,
            pod: 35,
            euro: 0,
            calorie: 0,
            msnf: 18,
            lactose: 10,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "White Chocolate",
            transation: "شکلات سفید",
            zuccheri: 40,
            grassi: 40,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 80,
            h2o: 20,
            pac: 40,
            pod: 40,
            euro: 0,
            calorie: 0,
            msnf: 20,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Valrhona Caraibe 66%",
            transation: "والرونا کارائیب ۶۶٪",
            zuccheri: 35,
            grassi: 40,
            proteine: 0,
            altrisolidi: 25,
            totalesolidi: 100,
            h2o: 0,
            pac: 35,
            pod: 35,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Felchlin Maracaibo Creole 49",
            transation: "فلشلین ماراکایبو کرئول ۴۹",
            zuccheri: 39.5,
            grassi: 42.9,
            proteine: 6.2,
            altrisolidi: 11.3,
            totalesolidi: 100,
            h2o: 0,
            pac: 39.5,
            pod: 34.64,
            euro: 0,
            calorie: 0,
            msnf: 15.93,
            lactose: 5.79,
            fibers: 0,
            polioli: 0,
            satfat: 0.1,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Felchlin Maracaibo Clasificado 65",
            transation: "فلشلین ماراکایبو کلاسیفیکادو ۶۵",
            zuccheri: 34.1,
            grassi: 42,
            proteine: 5.9,
            altrisolidi: 18,
            totalesolidi: 100,
            h2o: 0,
            pac: 34.1,
            pod: 34.1,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cacao powder 11%",
            transation: "پودر کاکائو ۱۱٪",
            zuccheri: 0,
            grassi: 11.1,
            proteine: 22.2,
            altrisolidi: 66.7,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cacao butter",
            transation: "کره کاکائو",
            zuccheri: 0,
            grassi: 100,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cacao paste",
            transation: "خمیر کاکائو",
            zuccheri: 0,
            grassi: 53.6,
            proteine: 14.3,
            altrisolidi: 32.05,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.05,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cacao powder 21%",
            transation: "پودر کاکائو ۲۱٪",
            zuccheri: 0,
            grassi: 21,
            proteine: 0,
            altrisolidi: 79,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Chocolate 65%",
            transation: "شکلات ۶۵٪",
            zuccheri: 35,
            grassi: 40,
            proteine: 0,
            altrisolidi: 25,
            totalesolidi: 100,
            h2o: 0,
            pac: 35,
            pod: 35,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Chocolate 70%",
            transation: "شکلات ۷۰٪",
            zuccheri: 30,
            grassi: 42.5,
            proteine: 0,
            altrisolidi: 27.5,
            totalesolidi: 100,
            h2o: 0,
            pac: 30,
            pod: 30,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Chocolate 55%",
            transation: "شکلات ۵۵٪",
            zuccheri: 45,
            grassi: 35,
            proteine: 0,
            altrisolidi: 20,
            totalesolidi: 100,
            h2o: 0,
            pac: 45,
            pod: 45,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Chocolate 60%",
            transation: "شکلات ۶۰٪",
            zuccheri: 40,
            grassi: 38,
            proteine: 0,
            altrisolidi: 22,
            totalesolidi: 100,
            h2o: 0,
            pac: 40,
            pod: 40,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Alcohol 40%",
            transation: "الکل ۴۰٪",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 33.39,
            totalesolidi: 33.39,
            h2o: 66.61,
            pac: 247.09,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Grand Marnier",
            transation: "گرند مارنیه",
            zuccheri: 27,
            grassi: 0,
            proteine: 0,
            altrisolidi: 33.39,
            totalesolidi: 60.39,
            h2o: 39.61,
            pac: 274.09,
            pod: 27,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Limoncello",
            transation: "لیمونچلو",
            zuccheri: 20,
            grassi: 0,
            proteine: 0,
            altrisolidi: 24.69,
            totalesolidi: 44.69,
            h2o: 55.31,
            pac: 202.71,
            pod: 20,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Aperol",
            transation: "آپِرول",
            zuccheri: 35,
            grassi: 0,
            proteine: 0,
            altrisolidi: 8.87,
            totalesolidi: 43.87,
            h2o: 56.13,
            pac: 100.64,
            pod: 35,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Amaretto",
            transation: "آمارتو",
            zuccheri: 10.6,
            grassi: 0,
            proteine: 0,
            altrisolidi: 23,
            totalesolidi: 33.6,
            h2o: 66.4,
            pac: 180.8,
            pod: 10.6,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cointreau",
            transation: "کوانترو",
            zuccheri: 20,
            grassi: 0,
            proteine: 0,
            altrisolidi: 33.39,
            totalesolidi: 53.39,
            h2o: 46.61,
            pac: 267.09,
            pod: 20,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Kahlua",
            transation: "کالوا",
            zuccheri: 32,
            grassi: 0,
            proteine: 0,
            altrisolidi: 16.28,
            totalesolidi: 48.28,
            h2o: 51.72,
            pac: 152.47,
            pod: 32,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Baileys",
            transation: "بیلیز",
            zuccheri: 19,
            grassi: 14.1,
            proteine: 2.8,
            altrisolidi: 14,
            totalesolidi: 49.9,
            h2o: 50.1,
            pac: 122.6,
            pod: 19,
            euro: 0,
            calorie: 0,
            msnf: 2.8,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lecithin",
            transation: "لسیتین",
            zuccheri: 0,
            grassi: 0,
            proteine: 0,
            altrisolidi: 100,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Watermelon",
            transation: "هندوانه",
            zuccheri: 6.2,
            grassi: 0.15,
            proteine: 0.61,
            altrisolidi: 1.64,
            totalesolidi: 8.6,
            h2o: 91.4,
            pac: 10.66,
            pod: 8.16,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lime",
            transation: "لایم (لیموترش سبز)",
            zuccheri: 1.69,
            grassi: 0,
            proteine: 0,
            altrisolidi: 10.05,
            totalesolidi: 11.74,
            h2o: 88.26,
            pac: 2.78,
            pod: 1.94,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cherry",
            transation: "گیلاس",
            zuccheri: 12.8,
            grassi: 0.2,
            proteine: 1.06,
            altrisolidi: 3.74,
            totalesolidi: 17.8,
            h2o: 82.2,
            pac: 24.12,
            pod: 14.61,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Grapefruit",
            transation: "گریپ‌فروت",
            zuccheri: 6.89,
            grassi: 0.14,
            proteine: 0.77,
            altrisolidi: 4.1,
            totalesolidi: 11.9,
            h2o: 88.1,
            pac: 9.93,
            pod: 7.76,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Apple",
            transation: "سیب",
            zuccheri: 9.59,
            grassi: 0.19,
            proteine: 0.44,
            altrisolidi: 4.28,
            totalesolidi: 14.5,
            h2o: 85.5,
            pac: 16.48,
            pod: 12.48,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Pineapple",
            transation: "آناناس",
            zuccheri: 9.85,
            grassi: 0.12,
            proteine: 0.54,
            altrisolidi: 3.49,
            totalesolidi: 14,
            h2o: 86,
            pac: 13.31,
            pod: 10.93,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Strawberry",
            transation: "توت‌فرنگی",
            zuccheri: 4.89,
            grassi: 0.3,
            proteine: 0.67,
            altrisolidi: 3.14,
            totalesolidi: 9,
            h2o: 91,
            pac: 8.89,
            pod: 6.15,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Grape",
            transation: "انگور",
            zuccheri: 8.16,
            grassi: 0.47,
            proteine: 0.81,
            altrisolidi: 6.26,
            totalesolidi: 15.7,
            h2o: 84.3,
            pac: 14.99,
            pod: 10.06,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Banana",
            transation: "موز",
            zuccheri: 12.2,
            grassi: 0.33,
            proteine: 1.09,
            altrisolidi: 11.48,
            totalesolidi: 25.1,
            h2o: 74.9,
            pac: 21.08,
            pod: 14.47,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Blackberry",
            transation: "شاه‌توت",
            zuccheri: 4.88,
            grassi: 0.49,
            proteine: 1.39,
            altrisolidi: 5.04,
            totalesolidi: 11.8,
            h2o: 88.2,
            pac: 9.15,
            pod: 5.97,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Pear",
            transation: "گلابی",
            zuccheri: 9.75,
            grassi: 0.14,
            proteine: 0.36,
            altrisolidi: 5.75,
            totalesolidi: 16,
            h2o: 84,
            pac: 17.85,
            pod: 13.63,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Peach",
            transation: "هلو",
            zuccheri: 8.38,
            grassi: 0.27,
            proteine: 0.91,
            altrisolidi: 2.11,
            totalesolidi: 11.7,
            h2o: 88.3,
            pac: 11.57,
            pod: 8.92,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.03,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Passion fruit",
            transation: "پشن‌فروت",
            zuccheri: 11.2,
            grassi: 0.7,
            proteine: 2.2,
            altrisolidi: 12.93,
            totalesolidi: 27.1,
            h2o: 72.9,
            pac: 11.2,
            pod: 11.2,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.07,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Apricot",
            transation: "زردآلو",
            zuccheri: 9.24,
            grassi: 0.39,
            proteine: 1.4,
            altrisolidi: 2.57,
            totalesolidi: 13.6,
            h2o: 86.4,
            pac: 12.22,
            pod: 9.32,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Papaya",
            transation: "پاپایا",
            zuccheri: 7.82,
            grassi: 0.26,
            proteine: 0.47,
            altrisolidi: 3.33,
            totalesolidi: 11.9,
            h2o: 88.1,
            pac: 14.86,
            pod: 9.49,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.02,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Kiwi",
            transation: "کیوی",
            zuccheri: 8.97,
            grassi: 0,
            proteine: 0,
            altrisolidi: 7.96,
            totalesolidi: 16.93,
            h2o: 83.07,
            pac: 16.74,
            pod: 10.56,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Orange juice",
            transation: "آب پرتقال",
            zuccheri: 8.5,
            grassi: 0,
            proteine: 0,
            altrisolidi: 1,
            totalesolidi: 9.5,
            h2o: 90.5,
            pac: 12.3,
            pod: 9.48,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Figs",
            transation: "انجیر",
            zuccheri: 16.3,
            grassi: 0.3,
            proteine: 0.75,
            altrisolidi: 3.55,
            totalesolidi: 20.9,
            h2o: 79.1,
            pac: 16.3,
            pod: 16.3,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Orange",
            transation: "پرتقال",
            zuccheri: 8.57,
            grassi: 0.15,
            proteine: 0.91,
            altrisolidi: 3.65,
            totalesolidi: 13.3,
            h2o: 86.7,
            pac: 12.51,
            pod: 9.76,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.02,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cherry sour",
            transation: "آلبالوی ترش",
            zuccheri: 8.49,
            grassi: 0.3,
            proteine: 1,
            altrisolidi: 4.1,
            totalesolidi: 13.9,
            h2o: 86.1,
            pac: 15.41,
            pod: 9.99,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.01,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lemon",
            transation: "لیمو",
            zuccheri: 2.52,
            grassi: 0,
            proteine: 0,
            altrisolidi: 8.5,
            totalesolidi: 11.02,
            h2o: 88.98,
            pac: 4.4,
            pod: 2.99,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lemon juice",
            transation: "آب لیمو",
            zuccheri: 2.52,
            grassi: 0,
            proteine: 0,
            altrisolidi: 5.17,
            totalesolidi: 7.69,
            h2o: 92.31,
            pac: 4.4,
            pod: 2.99,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Mandarin",
            transation: "نارنگی",
            zuccheri: 10.6,
            grassi: 0.31,
            proteine: 0.81,
            altrisolidi: 3.07,
            totalesolidi: 14.8,
            h2o: 85.2,
            pac: 14.66,
            pod: 11.77,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.01,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Blueberry",
            transation: "بلوبری",
            zuccheri: 9.96,
            grassi: 0.33,
            proteine: 0.74,
            altrisolidi: 4.77,
            totalesolidi: 15.8,
            h2o: 84.2,
            pac: 18.83,
            pod: 12.32,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Raspberry",
            transation: "تمشک قرمز",
            zuccheri: 4.42,
            grassi: 0.65,
            proteine: 1.2,
            altrisolidi: 7.93,
            totalesolidi: 14.2,
            h2o: 85.8,
            pac: 8.2,
            pod: 5.63,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Lime juice",
            transation: "آب لایم (لیموترش سبز)",
            zuccheri: 1.69,
            grassi: 0,
            proteine: 0,
            altrisolidi: 7.52,
            totalesolidi: 9.21,
            h2o: 90.79,
            pac: 2.78,
            pod: 1.94,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Mango",
            transation: "انبه",
            zuccheri: 13.7,
            grassi: 0.38,
            proteine: 0.82,
            altrisolidi: 1.6,
            totalesolidi: 16.5,
            h2o: 83.5,
            pac: 19.68,
            pod: 16.47,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Cucumber",
            transation: "خیار",
            zuccheri: 1.67,
            grassi: 0.11,
            proteine: 0.65,
            altrisolidi: 2.36,
            totalesolidi: 4.8,
            h2o: 95.2,
            pac: 3.14,
            pod: 2.1,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.01,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Celery",
            transation: "کرفس",
            zuccheri: 1.34,
            grassi: 0.17,
            proteine: 0.69,
            altrisolidi: 2.2,
            totalesolidi: 4.6,
            h2o: 95.4,
            pac: 2.46,
            pod: 1.19,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.2,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Carrot",
            transation: "هویج",
            zuccheri: 4.74,
            grassi: 0.24,
            proteine: 0.93,
            altrisolidi: 5.61,
            totalesolidi: 11.7,
            h2o: 88.3,
            pac: 5.76,
            pod: 4.98,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0.18,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Tomato",
            transation: "گوجه‌فرنگی",
            zuccheri: 2.63,
            grassi: 0.2,
            proteine: 0.88,
            altrisolidi: 1.78,
            totalesolidi: 5.5,
            h2o: 94.5,
            pac: 4.98,
            pod: 3.29,
            euro: 0,
            calorie: 0,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0.01,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
        {
            ingrediente: "Palm Oil",
            transation: "روغن پالم",
            zuccheri: 0,
            grassi: 100,
            proteine: 0,
            altrisolidi: 0,
            totalesolidi: 100,
            h2o: 0,
            pac: 0,
            pod: 0,
            euro: 460000,
            calorie: 884,
            msnf: 0,
            lactose: 0,
            fibers: 0,
            polioli: 0,
            satfat: 0,
            salt: 0,
            totcarbo: 0,
            sugars: 0,
            stabiliser: 0,
            category: "cat",
        },
    ];
    /**
     * اجرای تابع نمایش اطلاعات پس از بارگذاری کامل صفحه.
     */
    window.onload = function () {
        showInfo();
    };

    /**
     * اجرای تابع نمایش اطلاعات پس از آماده‌شدن ساختار DOM.
     */
    window.addEventListener("DOMContentLoaded", showInfo);

    /**
     * فراخوانی تابع مقداردهی اولیه اطلاعات و تنظیمات ماشین‌حساب.
     */
    function showInfo() {
        $scope.hofinito();
    }

    /* ==========================================
   تنظیمات پیش‌فرض دستور تهیه
========================================== */
    $scope.inputs = [];
    // مقداردهی اولیه مشخصات دستور تهیه
    $scope.recipe = {};
    $scope.recipe.name = "Gelato";
    $scope.recipe.temp = 11;
    $scope.recipe.weight = 10;

    // تعیین حالت محاسبات و نوع محاسبه پیش‌فرض
    $scope.selectCalculate = "gelato -11";
    $scope.calcMode = "base";

    // دسترسی به توابع داخلی Math در قالب AngularJS
    $scope.Math = window.Math;

    // hidden/show
    $scope.isHideing = false;

    /**
     * محدودکردن مقدار ورودی به بازه صفر تا صد.
     *
     * @param {number} value - مقدار ورودی
     * @returns {number} مقدار محدودشده در بازه مجاز
     */
    $scope.clampRange = function (value) {
        if (value < 0) return 0;
        if (value > 100) return 100;
        return value;
    };

    /* ==========================================
   مدیریت انتخاب مواد اولیه
========================================== */

    // آرایه نگهداری مواد اولیه انتخاب‌شده برای افزودن به دستور تهیه
    $scope.selectedIngredients = [];

    /**
     * تغییر وضعیت انتخاب ماده اولیه.
     * در صورت انتخاب، آبجکت ماده به آرایه اضافه می‌شود
     * و در صورت لغو انتخاب، از آرایه حذف خواهد شد.
     *
     * @param {Object} ingr - آبجکت ماده اولیه
     */
    $scope.toggleIngredient = function (ingr) {
        if (ingr.selected) {
            // اضافه کردن کل آبجکت به آرایه
            $scope.selectedIngredients.push(ingr);
        } else {
            // حذف آبجکت از آرایه
            const index = $scope.selectedIngredients.indexOf(ingr);

            if (index !== -1) {
                $scope.selectedIngredients.splice(index, 1);
            }
        }
    };

    /**
     * حذف ماده اولیه از فهرست انتخاب‌شده‌ها با کلیک روی چیپ.
     *
     * @param {Object} item - ماده اولیه موردنظر برای حذف
     */
    $scope.removeIngredient = function (item) {
        item.selected = false;

        const index = $scope.selectedIngredients.indexOf(item);

        if (index !== -1) {
            $scope.selectedIngredients.splice(index, 1);
        }
    };

    /* ==========================================
   جست‌وجو و فیلتر مواد اولیه
========================================== */

    // مقدار متنی جست‌وجوی مواد اولیه
    $scope.searchIngredient = "";

    /**
     * بررسی تطابق نام یا دسته‌بندی ماده اولیه با عبارت جست‌وجو.
     *
     * @param {Object} ingr - آبجکت ماده اولیه
     * @returns {boolean} نتیجه تطابق با عبارت جست‌وجو
     */
    $scope.filterIngredients = function (ingr) {
        let search = ($scope.searchIngredient || "").toLowerCase().trim();

        if (search === "") {
            return true;
        }

        let name = String(ingr.ingrediente || "").toLowerCase();
        let category = String(ingr.category || "").toLowerCase();
        let transation = String(ingr.transation || "").toLowerCase();

        return name.includes(search) || category.includes(search) || transation.includes(search);
    };

    /* ==========================================
   افزودن مواد اولیه به دستور تهیه
========================================== */

    /**
     * انتقال مواد اولیه انتخاب‌شده به فهرست مواد دستور تهیه.
     * پیش از افزودن، وجود ماده اولیه بررسی می‌شود تا از ثبت تکراری جلوگیری شود.
     * پس از انتقال، وضعیت انتخاب مواد بازنشانی خواهد شد.
     */
    $scope.addToRecipe = function () {
        if (!$scope.inputs) {
            $scope.inputs = [];
        }

        $scope.selectedIngredients.forEach(function (item) {
            var exists = $scope.inputs.some(function (row) {
                if (!row.tipo) return false;

                if (row.tipo.id != null && item.id != null) {
                    return row.tipo.id === item.id;
                }

                return row.tipo.ingrediente === item.ingrediente;
            });

            if (!exists) {
                $scope.inputs.push({
                    tipo: angular.copy(item),
                    peso: 0,
                    enabled: true,
                });
            }

            item.selected = false;
        });

        $scope.selectedIngredients = [];

        console.log($scope.inputs);
    };

    /**
     * بررسی اینکه آیا ماده اولیه از قبل به دستور تهیه اضافه شده است.
     *
     * @param {Object} item - ماده اولیه مورد بررسی
     * @returns {boolean} وضعیت وجود ماده در دستور تهیه
     */
    $scope.isIngredientAdded = function (item) {
        return (
            $scope.inputs &&
            $scope.inputs.some(function (row) {
                if (!row.tipo) return false;

                if (row.tipo.id != null && item.id != null) {
                    return row.tipo.id === item.id;
                }

                return row.tipo.ingrediente === item.ingrediente;
            })
        );
    };

    // console.log($scope.inputs);

    /* ==========================================
   راه‌اندازی ماشین‌حساب و محاسبات دستور تهیه
========================================== */

    /**
     * مقداردهی اولیه ماشین‌حساب و تعریف توابع محاسبه مقادیر مواد اولیه.
     * تمام محاسبات فقط مواد فعال در دستور تهیه را در نظر می‌گیرند.
     */
    $scope.hofinito = function hofinito() {
        $scope.inputs = [];

        /**
         * محاسبه مجموع وزن مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن مواد اولیه
         */
        $scope.getSum = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum += $scope.inputs[i].peso ? parseInt($scope.inputs[i].peso) : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع قند موجود در مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن قند
         */
        $scope.getSumZuccheri = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.zuccheri
                        ? ($scope.inputs[i].tipo.zuccheri * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع چربی مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن چربی
         */
        $scope.getSumGrassi = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.grassi
                        ? ($scope.inputs[i].tipo.grassi * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع پروتئین مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن پروتئین
         */
        $scope.getSumProteine = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.proteine
                        ? ($scope.inputs[i].tipo.proteine * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع سایر مواد جامد مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن سایر مواد جامد
         */
        $scope.getSumAltrisolidi = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.altrisolidi
                        ? ($scope.inputs[i].tipo.altrisolidi * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع کل مواد جامد مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن کل مواد جامد
         */
        $scope.getSumTotsolidi = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.totalesolidi
                        ? ($scope.inputs[i].tipo.totalesolidi * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع آب موجود در مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن آب
         */
        $scope.getSumAcqua = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.h2o
                        ? ($scope.inputs[i].tipo.h2o * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع مقدار PAC مواد اولیه فعال.
         *
         * @returns {number} مجموع ضد‌انجماد نسبی
         */
        $scope.getSumPAC = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.pac
                        ? ($scope.inputs[i].tipo.pac * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع مقدار POD مواد اولیه فعال.
         *
         * @returns {number} مجموع شیرینی نسبی
         */
        $scope.getSumPOD = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.pod
                        ? ($scope.inputs[i].tipo.pod * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع هزینه مواد اولیه فعال.
         *
         * @returns {number} مجموع هزینه
         */
        $scope.getSumEuro = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.euro
                        ? ($scope.inputs[i].tipo.euro * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع انرژی مواد اولیه فعال.
         *
         * @returns {number} مجموع کالری
         */
        $scope.getSumKcal = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.calorie
                        ? ($scope.inputs[i].tipo.calorie * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع مواد جامد بدون چربی شیر (MSNF).
         *
         * @returns {number} مجموع وزن MSNF
         */
        $scope.getSumMSNF = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.msnf
                        ? ($scope.inputs[i].tipo.msnf * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع لاکتوز مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن لاکتوز
         */
        $scope.getSumLAC = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.lactose
                        ? ($scope.inputs[i].tipo.lactose * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع فیبر مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن فیبر
         */
        $scope.getSumFibers = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.fibers
                        ? ($scope.inputs[i].tipo.fibers * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع پلی‌ال‌های مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن پلی‌ال‌ها
         */
        $scope.getSumPoly = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.polioli
                        ? ($scope.inputs[i].tipo.polioli * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع کربوهیدرات مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن کربوهیدرات
         */
        $scope.getSumCarbo = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.totcarbo
                        ? ($scope.inputs[i].tipo.totcarbo * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع چربی اشباع مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن چربی اشباع
         */
        $scope.getSumSFat = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.satfat
                        ? ($scope.inputs[i].tipo.satfat * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع نمک مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن نمک
         */
        $scope.getSumSalt = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.salt
                        ? ($scope.inputs[i].tipo.salt * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع قندهای ثبت‌شده در مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن قندها
         */
        $scope.getSumSugars = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.sugars
                        ? ($scope.inputs[i].tipo.sugars * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };

        /**
         * محاسبه مجموع استابلایزر مواد اولیه فعال.
         *
         * @returns {number} مجموع وزن استابلایزر
         */
        $scope.getSumStab = function () {
            var sum = 0;
            for (var i = 0; i < $scope.inputs.length; i++) {
                if ($scope.inputs[i].enabled === false) continue;
                sum +=
                    $scope.inputs[i].peso && $scope.inputs[i].tipo.stabiliser
                        ? ($scope.inputs[i].tipo.stabiliser * $scope.inputs[i].peso) / 100
                        : 0;
            }
            return sum;
        };
    };

    /**
     * نگهداری آیتم انتخاب‌شده برای حذف
     */
    $scope.deleteTarget = null;

    /**
     * نمایش مدال تأیید حذف
     * @param {Object} input - آیتم موردنظر
     */
    $scope.confirmDelete = function (input) {
        $scope.deleteTarget = input;

        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("deleteModal"));

        modal.show();
    };

    /**
     * حذف آیتم پس از تأیید کاربر
     */
    $scope.deleteInput = function () {
        if (!$scope.deleteTarget) return;

        var index = $scope.inputs.indexOf($scope.deleteTarget);

        if (index !== -1) {
            $scope.inputs.splice(index, 1);
        }

        $scope.deleteTarget = null;

        bootstrap.Modal.getInstance(document.getElementById("deleteModal")).hide();
    };

    /**
     * باز کردن مدال تغییر وزن کل فرمول
     */
    $scope.openScaleModal = function () {
        // مقدار اولیه برابر با وزن فعلی کل مواد
        $scope.targetTotal = 1000;
        //$scope.targetTotal = $scope.getSum();

        // نمایش مدال
        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("scaleModal"));

        modal.show();
    };

    /**
     * تغییر مقیاس فرمول با حفظ نسبت تمام مواد اولیه
     */
    $scope.applyScale = function () {
        var currentTotal = Number($scope.getSum());
        var target = Number($scope.targetTotal);

        // بررسی اعتبار وزن‌ها
        if (!currentTotal || currentTotal <= 0 || !target || target <= 0) {
            return;
        }

        // محاسبه ضریب تغییر مقیاس
        var factor = target / currentTotal;

        // پیدا کردن آخرین ماده دارای وزن مثبت
        var lastIndex = -1;

        angular.forEach($scope.inputs, function (input, index) {
            if (Number(input.peso) > 0) {
                lastIndex = index;
            }
        });

        var calculatedTotal = 0;

        // تغییر وزن تمام مواد با حفظ تناسب
        angular.forEach($scope.inputs, function (input, index) {
            var oldWeight = Number(input.peso) || 0;

            if (index === lastIndex) {
                // اصلاح اختلاف ناشی از گرد کردن اعداد
                input.peso = Math.round((target - calculatedTotal) * 100) / 100;
            } else {
                // محاسبه وزن جدید
                input.peso = Math.round(oldWeight * factor * 100) / 100;

                calculatedTotal += input.peso;
            }
        });

        // بستن مدال
        bootstrap.Modal.getInstance(document.getElementById("scaleModal")).hide();
    };

    /**
     * نگهداری ماده اولیه انتخاب‌شده برای تغییر درصد
     */
    $scope.percentTarget = null;

    /**
     * باز کردن مدال تنظیم درصد ماده اولیه
     * @param {Object} input - ماده اولیه انتخاب‌شده
     */
    $scope.openPercentModal = function (input) {
        $scope.percentTarget = input;

        // نمایش درصد فعلی ماده
        var total = Number($scope.getSum());

        $scope.percentValue = total > 0 ? (Number(input.peso) / total) * 100 : 0;

        // نمایش مدال
        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("percentModal"));

        modal.show();
    };

    /**
     * تنظیم درصد ماده انتخاب‌شده و مقیاس‌کردن سایر مواد
     * با حفظ وزن کل فرمول و نسبت مواد دیگر
     */
    /**
     * تنظیم درصد ماده انتخاب‌شده و مقیاس‌کردن سایر مواد
     * با حفظ وزن کل فرمول و نسبت مواد دیگر
     */
    $scope.applyPercent = function () {
        if (!$scope.percentTarget) return;

        var targetPercent = Number($scope.percentValue);

        // اعتبارسنجی درصد
        if (!Number.isFinite(targetPercent) || targetPercent <= 0 || targetPercent >= 100) {
            return;
        }

        // وزن کل فرمول
        var currentTotal = Number($scope.getSum());

        if (!currentTotal || currentTotal <= 0) return;

        // وزن فعلی ماده انتخاب‌شده
        var oldTargetWeight = Number($scope.percentTarget.peso) || 0;

        // مجموع وزن سایر مواد
        var otherWeight = currentTotal - oldTargetWeight;

        if (otherWeight <= 0) return;

        // محاسبه دقیق وزن جدید ماده
        var newWeight = (currentTotal * targetPercent) / 100;

        // ضریب تغییر وزن سایر مواد
        var factor = (currentTotal - newWeight) / otherWeight;

        // پیدا کردن آخرین ماده دیگر
        var lastIndex = -1;

        angular.forEach($scope.inputs, function (input, index) {
            if (input !== $scope.percentTarget && Number(input.peso) > 0) {
                lastIndex = index;
            }
        });

        var calculatedTotal = newWeight;

        // تغییر وزن سایر مواد
        angular.forEach($scope.inputs, function (input, index) {
            if (input === $scope.percentTarget) {
                input.peso = newWeight;
                return;
            }

            var oldWeight = Number(input.peso) || 0;

            if (index === lastIndex) {
                // جبران اختلاف گرد کردن
                input.peso = currentTotal - calculatedTotal;
            } else {
                // حفظ تناسب سایر مواد با دقت چهار رقم اعشار
                input.peso = Math.round(oldWeight * factor * 10000) / 10000;

                calculatedTotal += input.peso;
            }
        });

        // بستن مدال
        bootstrap.Modal.getInstance(document.getElementById("percentModal")).hide();
    };

    /**
     * باز کردن مدال تعیین وزن ماده
     *
     * @param {Object} input - ماده انتخاب‌شده
     */
    $scope.openWeightModal = function (input) {
        // ذخیره ماده انتخاب‌شده
        $scope.editingInput = input;

        // مقدار اولیه وزن
        $scope.tempWeight = input.peso || 0;

        // نمایش مدال
        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("weightModal"));

        modal.show();
    };

    /**
     * ثبت وزن جدید ماده
     */
    $scope.saveWeight = function () {
        // اعتبارسنجی وزن واردشده
        var weight = parseFloat($scope.tempWeight);

        if (isNaN(weight) || weight < 0) return;

        // ثبت وزن در ماده انتخاب‌شده
        $scope.editingInput.peso = weight;

        // بستن مدال
        var modal = bootstrap.Modal.getOrCreateInstance(document.getElementById("weightModal"));

        modal.hide();
    };
    /**
     * افزایش یا کاهش وزن ماده به میزان مشخص
     *
     * @param {Object} input - ماده انتخاب‌شده
     * @param {number} amount - میزان تغییر وزن
     */
    $scope.adjustWeight = function (input, amount) {
        var currentWeight = parseFloat(input.peso) || 0;

        input.peso = Math.max(0, currentWeight + amount);
    };

    /**
     * خروجی گرفتن از اطلاعات inputs به فرمت CSV
     * باز کردن آبجکت tipo و حذف ویژگی‌های داخلی AngularJS
     */
    /**
     * باز کردن مدال ذخیره فایل CSV
     */
    $scope.openExportModal = function () {
        $scope.exportFileName = "ingredients";
    };

    /**
     * ذخیره اطلاعات مواد اولیه در فایل CSV
     * همراه با نام انتخابی، تاریخ شمسی و ساعت ذخیره‌سازی
     */
    $scope.exportCSV = function () {
        let data = $scope.inputs;

        if (!data || !data.length) return;

        let fileName = ($scope.exportFileName || "ingredients").trim();

        if (!fileName) return;

        // ایجاد تاریخ شمسی
        let now = new Date();

        let date = new Intl.DateTimeFormat("en-US-u-ca-persian", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).formatToParts(now);

        let getPart = (type) => date.find((part) => part.type === type).value;

        // ایجاد تاریخ و ساعت فایل
        let timestamp =
            [getPart("year"), getPart("month"), getPart("day")].join("-") +
            "_" +
            [
                String(now.getHours()).padStart(2, "0"),
                String(now.getMinutes()).padStart(2, "0"),
                String(now.getSeconds()).padStart(2, "0"),
            ].join("-");

        let headers = [
            "ingrediente",
            "transation",
            "zuccheri",
            "grassi",
            "proteine",
            "altrisolidi",
            "totalesolidi",
            "h2o",
            "pac",
            "pod",
            "euro",
            "calorie",
            "msnf",
            "lactose",
            "fibers",
            "polioli",
            "satfat",
            "salt",
            "totcarbo",
            "sugars",
            "stabiliser",
            "category",
            "peso",
            "enabled",
        ];

        let csv = [
            headers.join(","),
            ...data.map((item) => {
                let row = {
                    ...item.tipo,
                    peso: item.peso,
                    enabled: item.enabled,
                };

                return headers
                    .map((header) => {
                        let value = row[header] ?? "";
                        return `"${String(value).replace(/"/g, '""')}"`;
                    })
                    .join(",");
            }),
        ].join("\r\n");

        let blob = new Blob(["\uFEFF" + csv], {
            type: "text/csv;charset=utf-8;",
        });

        let url = URL.createObjectURL(blob);
        let link = document.createElement("a");

        link.href = url;
        link.download = `${fileName}_${timestamp}.csv`;
        link.click();

        URL.revokeObjectURL(url);
    };

    /**
     * وارد کردن اطلاعات مواد اولیه از فایل CSV
     * و جایگزینی کامل آرایه inputs
     */
    $scope.importCSV = function (file) {
        if (!file) return;

        let reader = new FileReader();

        reader.onload = function (event) {
            let text = event.target.result.replace(/^\uFEFF/, "");

            let rows = text.split(/\r?\n/).filter((row) => row.trim() !== "");

            if (rows.length < 2) return;

            let headers = rows[0].split(",").map((header) => header.trim());

            let data = rows.slice(1).map((row) => {
                let values = row.match(/("(?:[^"]|"")*"|[^,]*)(,|$)/g) || [];

                values = values.map((value) => value.replace(/,$/, "").replace(/^"|"$/g, "").replace(/""/g, '"'));

                let item = {};

                headers.forEach((header, index) => {
                    item[header] = values[index] || "";
                });

                let tipo = {};

                Object.keys(item).forEach((key) => {
                    if (key !== "peso" && key !== "enabled") {
                        tipo[key] = item[key];
                    }
                });

                [
                    "zuccheri",
                    "grassi",
                    "proteine",
                    "altrisolidi",
                    "totalesolidi",
                    "h2o",
                    "pac",
                    "pod",
                    "euro",
                    "calorie",
                    "msnf",
                    "lactose",
                    "fibers",
                    "polioli",
                    "satfat",
                    "salt",
                    "totcarbo",
                    "sugars",
                    "stabiliser",
                ].forEach((key) => {
                    if (tipo[key] !== undefined) {
                        tipo[key] = Number(tipo[key]);
                    }
                });

                tipo.selected = true;

                return {
                    tipo: tipo,
                    peso: Number(item.peso) || 0,
                    enabled: item.enabled === "true",
                };
            });

            $scope.$apply(function () {
                $scope.inputs = data;
            });
        };

        reader.readAsText(file, "UTF-8");
    };

    /**
     * Scoopino - Automatic Gelato Balancer
     *
     * الگوریتم بالانس خودکار فرمول جلاتو.
     * این بخش فقط وزن مواد اولیه موجود در $scope.inputs را تغییر می‌دهد
     * و اطلاعات سایر مواد یا ساختار آرایه را دست‌کاری نمی‌کند.
     */

    (function () {
        "use strict";

        // وزن نهایی هدف برای کل فرمول بر حسب گرم
        var TARGET_TOTAL = 1000;

        /**
         * محدوده‌های هدف پارامترهای فرمول و وزن اهمیت هر پارامتر در الگوریتم.
         * وزن بیشتر به معنی اهمیت بالاتر آن پارامتر در فرایند بهینه‌سازی است.
         */
        var DEFAULT_TARGETS = {
            pod: { min: 12, max: 17, weight: 1 },
            npac: { min: 33, max: 42, weight: 1 },
            lactose: { min: 4, max: 6, weight: 1 },
            sandiness: { min: 5, max: 9, weight: 1 },
            fat: { min: 5, max: 12, weight: 1 },
            protein: { min: 3, max: 6, weight: 1 },
            proteinSolids: { min: 9, max: 13, weight: 1 },
            totalSolids: { min: 31, max: 45, weight: 1 },
            water: { min: 57, max: 70, weight: 1 },
        };

        // مقداردهی اولیه محدوده‌های هدف و وضعیت بالانس فرمول
        $scope.balanceTargets = angular.copy(DEFAULT_TARGETS);
        $scope.balanceStatus = null;
        $scope.balanceReport = null;
        $scope.balanceUndo = null;

        /**
         * تبدیل مقدار ورودی به عدد معتبر.
         * در صورت نامعتبر بودن مقدار، صفر برگردانده می‌شود.
         *
         * @param {*} value - مقدار ورودی برای تبدیل
         * @returns {number} مقدار عددی معتبر
         */
        function num(value) {
            var n = parseFloat(value);
            return Number.isFinite(n) ? n : 0;
        }

        /**
         * محاسبه پارامترهای فرمول بر اساس وزن مواد اولیه.
         * مقادیر محاسبه‌شده شامل شیرینی نسبی، ضد‌انجماد نسبی،
         * لاکتوز، چربی، پروتئین، مواد جامد و آب هستند.
         *
         * @param {number[]} weights - آرایه وزن مواد اولیه
         * @param {Object[]} rows - آرایه مواد اولیه فرمول
         * @returns {Object|null} مقادیر محاسبه‌شده پارامترها
         */
        function calculate(weights, rows) {
            var s = {
                pod: 0,
                pac: 0,
                lactose: 0,
                fat: 0,
                protein: 0,
                solids: 0,
                water: 0,
            };

            // محاسبه سهم هر ماده اولیه در مجموع ترکیبات فرمول
            rows.forEach(function (row, i) {
                var t = row.tipo || {};
                var w = weights[i];

                s.pod += (w * num(t.pod)) / 100;
                s.pac += (w * num(t.pac)) / 100;
                s.lactose += (w * num(t.lactose)) / 100;
                s.fat += (w * num(t.grassi)) / 100;
                s.protein += (w * num(t.proteine)) / 100;
                s.solids += (w * num(t.totalesolidi)) / 100;
                s.water += (w * num(t.h2o)) / 100;
            });

            // محاسبه وزن کل مواد اولیه
            var total = weights.reduce(function (a, b) {
                return a + b;
            }, 0);

            // در صورت نبود وزن معتبر، محاسبات ادامه پیدا نمی‌کند
            if (total <= 0) return null;

            // محاسبه درصد کل مواد جامد
            var ts = (s.solids / total) * 100;

            // محاسبه و بازگرداندن شاخص‌های نهایی فرمول
            return {
                pod: (s.pod / total) * 100,
                npac: 100 - ts > 0 ? (((s.pac / total) * 100) / (100 - ts)) * 100 : NaN,
                lactose: (s.lactose / total) * 100,
                sandiness: s.water > 0 ? (s.lactose / s.water) * 100 : NaN,
                fat: (s.fat / total) * 100,
                protein: (s.protein / total) * 100,
                proteinSolids: s.solids > 0 ? (s.protein / s.solids) * 100 : NaN,
                totalSolids: ts,
                water: (s.water / total) * 100,
            };
        }

        /**
         * محاسبه امتیاز خطای فرمول نسبت به محدوده‌های هدف.
         * مقادیر خارج از محدوده جریمه می‌شوند.
         * همچنین تغییر بیش از حد وزن مواد اولیه نسبت به وزن اولیه
         * به‌عنوان جریمه اضافی در نظر گرفته می‌شود.
         *
         * @param {Object} metrics - شاخص‌های محاسبه‌شده فرمول
         * @param {Object} targets - محدوده‌های هدف پارامترها
         * @param {number[]} original - وزن‌های اولیه نرمال‌شده
         * @param {number[]} weights - وزن‌های فعلی مواد اولیه
         * @returns {number} امتیاز خطای فرمول
         */
        function score(metrics, targets, original, weights) {
            var loss = 0;

            // محاسبه جریمه پارامترهایی که خارج از محدوده هدف هستند
            Object.keys(targets).forEach(function (key) {
                var target = targets[key];
                var value = metrics[key];

                if (!Number.isFinite(value)) {
                    loss += 1000000;
                    return;
                }

                var outside = value < target.min ? target.min - value : value > target.max ? value - target.max : 0;

                var scale = Math.max(target.max - target.min, 0.01);

                loss += num(target.weight) * Math.pow(outside / scale, 2);
            });

            // محاسبه میزان تغییر وزن مواد اولیه نسبت به مقادیر اولیه
            var movement = 0;

            for (var i = 0; i < weights.length; i++) {
                movement += Math.pow((weights[i] - original[i]) / TARGET_TOTAL, 2);
            }

            // ترکیب جریمه خروج از محدوده و میزان تغییر وزن مواد
            return loss + movement * 0.002;
        }

        /**
         * ایجاد مولد اعداد شبه‌تصادفی با استفاده از مقدار اولیه مشخص.
         * استفاده از Seed ثابت باعث تکرارپذیری نتایج الگوریتم می‌شود.
         *
         * @param {number} seed - مقدار اولیه مولد اعداد
         * @returns {Function} تابع تولید عدد شبه‌تصادفی
         */
        function randomGenerator(seed) {
            var state = seed >>> 0;

            return function () {
                state = (state * 1664525 + 1013904223) >>> 0;
                return state / 4294967296;
            };
        }

        /**
         * اجرای الگوریتم بالانس خودکار دستور تهیه.
         *
         * ابتدا مواد اولیه فعال انتخاب و وزن آن‌ها به 1000 گرم نرمال می‌شود.
         * سپس با استفاده از الگوریتم بهینه‌سازی، وزن مواد تغییر می‌کند
         * تا پارامترهای فرمول تا حد امکان در محدوده‌های هدف قرار بگیرند.
         * در پایان وزن‌های جدید اعمال و گزارش نتیجه ذخیره می‌شود.
         */
        $scope.balanceRecipe = function () {
            // انتخاب مواد اولیه معتبر و فعال برای انجام محاسبات
            var rows = ($scope.inputs || []).filter(function (row) {
                return row && row.tipo && row.enabled !== false && num(row.peso) >= 0;
            });

            // حداقل دو ماده اولیه برای اجرای الگوریتم لازم است
            if (rows.length < 2) {
                $scope.balanceStatus = "حداقل دو ماده لازم است.";
                return;
            }

            // ذخیره وزن اولیه مواد برای مقایسه و امکان بازگردانی
            var original = rows.map(function (row) {
                return num(row.peso);
            });

            // محاسبه مجموع وزن اولیه فرمول
            var originalTotal = original.reduce(function (a, b) {
                return a + b;
            }, 0);

            // جلوگیری از اجرای الگوریتم برای فرمول بدون وزن معتبر
            if (originalTotal <= 0) {
                $scope.balanceStatus = "وزن کل فرمول معتبر نیست.";
                return;
            }

            // Normalize to exactly 1000 grams.
            // تبدیل نسبت وزن مواد اولیه به فرمولی با وزن کل 1000 گرم
            var normalized = original.map(function (w) {
                return (w / originalTotal) * TARGET_TOTAL;
            });

            // دریافت محدوده‌های هدف تعریف‌شده برای بالانس
            var targets = $scope.balanceTargets || DEFAULT_TARGETS;

            // مقداردهی اولیه بهترین حالت و وضعیت فعلی الگوریتم
            var best = normalized.slice();
            var current = normalized.slice();

            var bestMetrics = calculate(best, rows);
            var bestScore = score(bestMetrics, targets, normalized, best);
            var currentScore = bestScore;

            // ایجاد مولد اعداد شبه‌تصادفی بر اساس مشخصات فرمول
            var rand = randomGenerator(Math.floor(originalTotal * 1000) + rows.length * 7919);

            // تنظیمات تعداد تکرار و اندازه تغییر وزن در هر مرحله
            var iterations = 24000;
            var startStep = 120;
            var minStep = 0.01;

            // اجرای مراحل جست‌وجو برای یافتن ترکیب بهینه وزن مواد
            for (var j = 0; j < iterations; j++) {
                var progress = j / iterations;

                // کاهش تدریجی اندازه تغییر وزن در طول اجرای الگوریتم
                var step = Math.max(minStep, startStep * (1 - progress) * (1 - progress));

                // انتخاب تصادفی ماده اهداکننده و ماده دریافت‌کننده وزن
                var donor = Math.floor(rand() * rows.length);
                var receiver = Math.floor(rand() * rows.length);

                // رد مرحله در صورت انتخاب یک ماده یکسان یا نبود وزن قابل انتقال
                if (donor === receiver || current[donor] <= 0) {
                    continue;
                }

                // تعیین مقدار وزن قابل انتقال از ماده اهداکننده
                var transfer = Math.min(current[donor], step * (0.15 + rand() * 0.85));

                // ایجاد نسخه جدید از وزن‌ها برای ارزیابی ترکیب پیشنهادی
                var candidate = current.slice();

                candidate[donor] -= transfer;
                candidate[receiver] += transfer;

                // محاسبه شاخص‌ها و امتیاز خطای ترکیب پیشنهادی
                var metrics = calculate(candidate, rows);

                var candidateScore = score(metrics, targets, normalized, candidate);

                // کاهش تدریجی دمای الگوریتم برای کنترل پذیرش تغییرات نامطلوب
                var temperature = Math.max(0.00002, 0.025 * (1 - progress));

                // پذیرش ترکیب جدید در صورت بهبود امتیاز یا بر اساس احتمال دمایی
                var accept =
                    candidateScore < currentScore || rand() < Math.exp((currentScore - candidateScore) / temperature);

                if (accept) {
                    current = candidate;
                    currentScore = candidateScore;
                }

                // ذخیره بهترین ترکیب پیدا‌شده در طول اجرای الگوریتم
                if (candidateScore < bestScore) {
                    best = candidate;
                    bestScore = candidateScore;
                    bestMetrics = metrics;
                }
            }

            // Round to 0.01 gram.
            // گرد کردن وزن نهایی مواد اولیه تا دقت 0.01 گرم
            var rounded = best.map(function (w) {
                return Math.max(0, Math.round(w * 100) / 100);
            });

            // Correct rounding difference.
            // محاسبه اختلاف ناشی از گرد کردن با وزن هدف 1000 گرم
            var sum = rounded.reduce(function (a, b) {
                return a + b;
            }, 0);

            var correction = Math.round((TARGET_TOTAL - sum) * 100) / 100;

            // اعمال اختلاف گرد کردن روی ماده‌ای با بیشترین وزن
            var index = rounded.indexOf(Math.max.apply(null, rounded));

            rounded[index] = Math.round((rounded[index] + correction) * 100) / 100;

            // محاسبه مجدد پارامترهای فرمول بر اساس وزن‌های نهایی
            var finalMetrics = calculate(rounded, rows);

            // بررسی قرارگیری تمام پارامترها در محدوده‌های هدف
            var allInRange = Object.keys(targets).every(function (key) {
                var target = targets[key];
                var value = finalMetrics[key];

                return Number.isFinite(value) && value >= target.min - 0.005 && value <= target.max + 0.005;
            });

            // Save original weights for Undo.
            // ذخیره وزن‌های قبلی برای امکان بازگردانی عملیات بالانس
            $scope.balanceUndo = rows.map(function (row) {
                return {
                    row: row,
                    peso: row.peso,
                };
            });

            // Apply new weights.
            // اعمال وزن‌های جدید محاسبه‌شده روی مواد اولیه
            rows.forEach(function (row, i) {
                row.peso = rounded[i];
            });

            // ذخیره گزارش مقایسه وضعیت فرمول قبل و بعد از بالانس
            $scope.balanceReport = {
                before: calculate(original, rows),
                after: finalMetrics,
                targets: angular.copy(targets),
                totalBefore: originalTotal,
                totalAfter: rounded.reduce(function (a, b) {
                    return a + b;
                }, 0),
                success: allInRange,
            };

            // تعیین پیام وضعیت بر اساس نتیجه نهایی بالانس
            $scope.balanceStatus = allInRange
                ? "فرمول 1000 گرمی با موفقیت بالانس شد."
                : "بهترین نتیجه اعمال شد؛ بعضی پارامترها خارج از محدوده‌اند.";
            $scope.notifation = false;

            // ثبت و نمایش پیام نتیجه عملیات
            console.log($scope.balanceStatus);
            $scope.notifation = $scope.balanceStatus;

            // به‌روزرسانی رابط کاربری AngularJS پس از تغییر مقادیر
            if ($scope.$applyAsync) {
                $scope.$applyAsync();
            }
        };

        // Undo previous balancing.
        /**
         * بازگردانی وزن مواد اولیه به مقادیر ثبت‌شده پیش از آخرین بالانس.
         * پس از بازگردانی، گزارش و اطلاعات مربوط به عملیات بالانس پاک می‌شوند.
         */
        $scope.undoBalance = function () {
            // در صورت نبود اطلاعات ذخیره‌شده، عملیات بازگردانی انجام نمی‌شود
            if (!$scope.balanceUndo) return;

            // بازیابی وزن اولیه هر ماده
            $scope.balanceUndo.forEach(function (item) {
                item.row.peso = item.peso;
            });

            // پاک‌سازی اطلاعات مربوط به بالانس قبلی
            $scope.balanceUndo = null;
            $scope.balanceReport = null;

            // ثبت پیام وضعیت بازگردانی
            $scope.balanceStatus = "وزن‌های اولیه بازیابی شدند.";

            // به‌روزرسانی رابط کاربری AngularJS پس از بازگردانی
            if ($scope.$applyAsync) {
                $scope.$applyAsync();
            }
        };
    })();

    /**
     * ثبت کنترلر اصلی در ماژول Scopo
     */
    angular.module("scopoApp").controller("bxController", bxController);

    /**
     * راه‌اندازی SortableJS برای مرتب‌سازی ردیف‌های جدول
     */
    $timeout(function () {
        var sortableElement = document.querySelector("#sortable");

        // بررسی وجود عنصر جدول
        if (!sortableElement) return;

        Sortable.create(sortableElement, {
            animation: 250,
            easing: "cubic-bezier(0.25, 1, 0.5, 1)",
            handle: ".td-arrows",
            chosenClass: "sortable-chosen",
            forceFallback: true,
            fallbackClass: "sortable-fallback",
            group: "shared",
            pull: "clone",

            onChoose: function () {
                sortableElement.classList.add("is-dragging");
            },

            onUnchoose: function () {
                sortableElement.classList.remove("is-dragging");
            },
        });
    });
}
// end control
/**
 * ثبت کنترلر اصلی در ماژول Scopo
 */
angular.module("scopoApp").controller("bxController", bxController);
/**
 * فعال‌سازی اسکرول افقی با کشیدن موس (Click & Drag)
 * امکان جابه‌جایی افقی چیپ‌ها با نگه‌داشتن کلیک چپ موس
 * بدون ایجاد اختلال در اسکرول لمسی دستگاه‌های موبایل
 */
document.querySelectorAll(".overflow-x-auto").forEach((container) => {
    /**
     * وضعیت فعال بودن عملیات کشیدن
     * @type {boolean}
     */
    let isDragging = false;

    /**
     * موقعیت افقی اولیه نشانگر موس
     * @type {number}
     */
    let startX = 0;

    /**
     * مقدار اولیه اسکرول افقی
     * @type {number}
     */
    let scrollLeft = 0;

    /**
     * شروع عملیات کشیدن با دکمه چپ موس
     * @param {MouseEvent} e - رویداد کلیک موس
     */
    container.addEventListener("mousedown", (e) => {
        if (e.button !== 0) return;

        isDragging = true;
        startX = e.pageX;
        scrollLeft = container.scrollLeft;

        container.classList.add("is-dragging");
    });

    /**
     * جابه‌جایی محتوای افقی هنگام حرکت موس
     * @param {MouseEvent} e - رویداد حرکت موس
     */
    window.addEventListener("mousemove", (e) => {
        if (!isDragging) return;

        e.preventDefault();

        const walk = e.pageX - startX;
        container.scrollLeft = scrollLeft - walk;
    });

    /**
     * پایان عملیات کشیدن با رها کردن موس
     */
    window.addEventListener("mouseup", () => {
        isDragging = false;
        container.classList.remove("is-dragging");
    });

    /**
     * پایان عملیات کشیدن هنگام خروج موس از پنجره
     */
    window.addEventListener("blur", () => {
        isDragging = false;
        container.classList.remove("is-dragging");
    });
});

/**
 * مقداردهی اولیه تمام Popoverهای موجود در صفحه.
 * ابتدا عناصر دارای ویژگی data-bs-toggle="popover" انتخاب می‌شوند،
 * سپس برای هر عنصر یک نمونه از Bootstrap Popover ساخته می‌شود.
 */
const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
const popoverList = [...popoverTriggerList].map((popoverTriggerEl) => new bootstrap.Popover(popoverTriggerEl));

/**
 * استخراج نام مواد اولیه و مرتب‌سازی بر اساس وزن نزولی
 */
function showIngredients() {
    const table = document.getElementById("ingredientList");
    const ingredients = [];

    if (!table) return;

    const rows = table.querySelectorAll("tr");

    rows.forEach(function (row) {
        const name = row.querySelector("h5")?.textContent.trim();
        const weightLabel = row.querySelector("label");

        if (!name || !weightLabel) return;

        const weight = parseFloat(weightLabel.textContent.replace(/[^\d.-]/g, ""));

        ingredients.push({
            name: name,
            weight: weight || 0,
        });
    });

    ingredients.sort(function (a, b) {
        return b.weight - a.weight;
    });

    document.getElementById("showIngredients").textContent = ingredients.map((item) => item.name).join(", ");
}

/**
 * @file مدیریت تولید و دانلود فایل PDF فرمول جلاتو در Scopo
 * @description
 * دریافت اطلاعات فرمول از کنترلر AngularJS،
 * ساخت ساختار HTML اختصاصی برای خروجی PDF،
 * قالب‌بندی مواد اولیه و دانلود مستقیم فایل با فرمت A5 افقی.
 *
 * @requires AngularJS
 * @requires html2pdf.js
 */

/**
 * تولید و دانلود مستقیم فایل PDF فرمول جلاتو
 *
 * @async
 * @function printRecipe
 * @returns {Promise<void>}
 *
 * @description
 * این تابع اطلاعات فرمول فعال را از کنترلر AngularJS دریافت می‌کند
 * و با استفاده از کتابخانه html2pdf.js یک فایل PDF تولید می‌کند.
 *
 * ساختار خروجی شامل موارد زیر است:
 * - نام فرمول
 * - شماره فرمول
 * - وزن کل فرمول
 * - تاریخ و ساعت تولید خروجی
 * - مرحله تولید (Stage 1)
 * - فهرست مواد اولیه و وزن هر ماده
 * - مجموع وزن مواد اولیه
 *
 * @throws {Error} در صورت بروز خطا هنگام تولید فایل PDF
 */
async function printRecipe() {
    /**
     * دریافت عنصر جدول مواد اولیه از DOM
     * این جدول به عنوان نقطه دسترسی به Scope کنترلر AngularJS استفاده می‌شود.
     *
     * @type {HTMLElement|null}
     */
    const table = document.getElementById("ingredientList");

    /**
     * بررسی وجود جدول مواد اولیه و بارگذاری AngularJS
     * در صورت نبود هرکدام، اجرای تابع متوقف می‌شود.
     */
    if (!table || !window.angular) {
        alert("Recipe data not found!");
        return;
    }

    /**
     * بررسی بارگذاری کتابخانه html2pdf.js
     * این کتابخانه مسئول تبدیل HTML به فایل PDF و دانلود آن است.
     */
    if (typeof html2pdf === "undefined") {
        alert("PDF library not loaded!");
        return;
    }

    /**
     * دریافت Scope کنترلر AngularJS متصل به جدول
     *
     * @type {Object}
     */
    const scope = angular.element(table).scope();

    /**
     * بررسی دسترسی به اطلاعات فرمول
     * در صورت در دسترس نبودن Scope یا آرایه مواد اولیه،
     * عملیات تولید PDF متوقف می‌شود.
     */
    if (!scope || !scope.inputs) {
        alert("Recipe data not available!");
        return;
    }

    /**
     * دریافت اطلاعات موردنیاز از کنترلر AngularJS
     */

    /** @type {Array<Object>} فهرست مواد اولیه فرمول */
    const inputs = scope.inputs;

    /** @type {Object} اطلاعات و تنظیمات فرمول فعال */
    const recipe = scope.recipe;

    /** @type {number} مجموع وزن مواد اولیه فعال */
    const total = scope.getSum();

    /**
     * دریافت وزن کل فرمول بر حسب کیلوگرم
     *
     * @type {number}
     */
    const weight = Number(recipe.weight) || 0;

    /**
     * ثبت تاریخ و ساعت فعلی برای درج در سربرگ PDF
     *
     * @type {string}
     */
    const date = new Date().toLocaleString();

    /**
     * تبدیل کاراکترهای خاص HTML به موجودیت‌های امن
     *
     * @function escapeHTML
     * @param {*} value - مقدار ورودی برای تبدیل
     * @returns {string} متن ایمن برای درج در HTML
     *
     * @description
     * جلوگیری از تفسیر ناخواسته کاراکترهای HTML
     * مانند تگ‌ها و علامت‌های نقل‌قول در محتوای خروجی.
     */
    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (char) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#039;",
            }[char];
        });
    }

    /**
     * متغیرهای موردنیاز برای ساخت جدول مواد اولیه
     */

    /** @type {string} کد HTML ردیف‌های جدول */
    let rows = "";

    /** @type {number} مجموع وزن مواد اولیه در مرحله فعلی */
    let stageTotal = 0;

    /** @type {number} شماره ردیف مواد اولیه */
    let index = 0;

    /**
     * پیمایش مواد اولیه و ایجاد ردیف‌های جدول PDF
     *
     * مواد غیرفعال یا فاقد اطلاعات ماده اولیه از خروجی حذف می‌شوند.
     * وزن هر ماده متناسب با وزن نهایی فرمول محاسبه می‌شود.
     */
    inputs.forEach(function (input) {
        /**
         * نادیده گرفتن مواد فاقد اطلاعات یا مواد غیرفعال
         */
        if (!input.tipo || input.enabled === false) return;

        /**
         * محاسبه وزن نهایی هر ماده بر اساس نسبت آن در فرمول
         *
         * @type {number}
         */
        const ingredientWeight = total ? ((100 * input.peso) / total) * 10 * weight : 0;

        /**
         * اضافه کردن وزن ماده به مجموع وزن مرحله
         */
        stageTotal += ingredientWeight;

        /**
         * افزایش شماره ردیف جدول
         */
        index++;

        /**
         * ایجاد ردیف HTML شامل شماره، نام و وزن ماده اولیه
         */
        rows += `
            <tr>
                <td class="number">${index}</td>
                <td>${escapeHTML(input.tipo.transation)}</td>
                <td class="weight">${ingredientWeight.toFixed(0)} g</td>
                <td></td>
            </tr>
        `;
    });

    /**
     * ایجاد عنصر اصلی مخصوص تولید PDF
     *
     * این عنصر به صورت موقت به DOM اضافه می‌شود
     * و پس از پایان عملیات دانلود حذف خواهد شد.
     *
     * @type {HTMLDivElement}
     */
    const container = document.createElement("div");

    /**
     * تنظیم موقعیت و ابعاد ظرف اصلی PDF
     *
     * عرض 794 پیکسل برای ایجاد بوم خروجی مناسب در html2canvas
     * در نظر گرفته شده است.
     */
    container.style.width = "794px";
    container.style.position = "fixed";
    container.style.left = "-10000px";
    container.style.top = "0";
    container.style.background = "#ffffff";

    /**
     * ایجاد ساختار HTML و CSS اختصاصی سند PDF
     *
     * تمام استایل‌های این بخش فقط روی خروجی PDF اعمال می‌شوند
     * و تغییری در ظاهر اصلی برنامه ایجاد نمی‌کنند.
     */
    container.innerHTML = `
        <style>

            /**
             * تنظیمات اصلی سند PDF
             */
            #scopo-pdf {
                width: 100%;
                padding: 30px 100px 20px 30px;
                background: #fff;
                color: #111;
                font-family: Vazirmatn, Arial, sans-serif;
                font-size: 14px;
                box-sizing: border-box;
            }

            /**
             * یکسان‌سازی محاسبه ابعاد عناصر داخلی سند
             */
            #scopo-pdf * {
                box-sizing: border-box;
            }

            /**
             * عنوان اصلی فرمول
             * نمایش نام فرمول در مرکز سربرگ
             */
            #scopo-pdf h1 {
                text-align: center;
                font-size: 25px;
                font-weight: bold;
                margin: 0 0 1rem;
                text-transform: uppercase;
            }

            /**
             * بخش اطلاعات فرمول
             * شامل شماره، وزن کل و تاریخ
             */
            #scopo-pdf .info {
                display: flex;
                justify-content: center;
                gap: 8px;
                margin-bottom: 1rem;
            }

            /**
             * ظاهر هر کادر اطلاعات در سربرگ
             */
            #scopo-pdf .info span {
                border: 1px solid #000;
                padding: 5px 12px;
                font-weight: bold;
            }

            /**
             * عنوان مرحله تولید
             * مانند Stage 1
             */
            #scopo-pdf h3 {
                text-align: center;
                font-size: 15px;
                font-weight: normal;
                margin: 20px 0 12px;
            }

            /**
             * تنظیمات کلی جدول مواد اولیه
             */
            #scopo-pdf table {
                width: 100%;
                border-collapse: collapse;
            }

            /**
             * تنظیمات سلول‌های جدول
             */
            #scopo-pdf td {
                border: 1px solid #000;
                padding: 9px;
                border-bottom:0;
                border-left:0;
            }

            #scopo-pdf td:last-child {
                border-left: 1px solid #000;
            }

            /**
             * ستون شماره ردیف
             */
            #scopo-pdf .number {
                width: 9%;
                text-align: center;
            }

            /**
             * ستون وزن مواد اولیه
             */
            #scopo-pdf .weight {
                width: 15%;
                font-weight: bold;
                text-align: center;
                direction: ltr;
            }

            /**
             * تنظیمات ردیف مجموع وزن مرحله
             */
            #scopo-pdf .total-row td {
                border: none;
                padding-top: 15px;
                font-weight: bold;
            }

            /**
             * کادر نمایش مجموع وزن مواد اولیه
             */
            #scopo-pdf .total-weight {
                border: 1px solid #000 !important;
                text-align: center;
                direction: ltr;
            }

        </style>

        <!-- محتوای اصلی سند PDF -->
        <div id="scopo-pdf">

            <!-- نام فرمول -->
            <h1>${escapeHTML(recipe.name || "Gelato")}</h1>

            <!-- اطلاعات شناسایی و مشخصات فرمول -->
            <div class="info">
                <span>Nr: 1</span>
                <span>Weight: ${weight.toFixed(2)} kg</span>
                <span>${escapeHTML(date)}</span>
            </div>

            <!-- عنوان مرحله تولید -->
            <h3>Stage 1</h3>

            <!-- جدول مواد اولیه -->
            <table>
                <tbody>

                    <!-- ردیف‌های تولیدشده برای مواد اولیه -->
                    ${rows}

                    <!-- ردیف مجموع وزن مرحله -->
                    <tr class="total-row">
                        <td colspan="2"></td>
                        <td class="total-weight">
                            ${stageTotal.toFixed(0)} g
                        </td>
                        <td colspan="2">lore intro</td>
                    </tr>

                </tbody>
            </table>

        </div>
    `;

    /**
     * اضافه کردن موقت سند PDF به DOM
     *
     * html2canvas برای تبدیل HTML به تصویر
     * به حضور عنصر در DOM نیاز دارد.
     */
    document.body.appendChild(container);

    /**
     * تنظیمات مربوط به تولید فایل PDF
     *
     * @type {Object}
     *
     * margin:
     * فاصله حاشیه‌های سند بر حسب واحد تعیین‌شده.
     *
     * filename:
     * نام فایل PDF بر اساس نام فرمول.
     *
     * image:
     * تنظیم فرمت و کیفیت تصویر خروجی.
     *
     * html2canvas:
     * تنظیم نحوه تبدیل HTML به تصویر.
     *
     * jsPDF:
     * تنظیم ابعاد صفحه، واحد اندازه‌گیری و جهت سند.
     */
    const options = {
        /** فاصله حاشیه‌های صفحه بر حسب میلی‌متر */
        margin: 0,

        /**
         * نام فایل خروجی
         * حذف کاراکترهای غیرمجاز سیستم‌عامل از نام فایل
         */
        filename: `${(recipe.name || "Gelato").replace(/[\\/:*?"<>|]/g, "-")}.pdf`,

        /**
         * تنظیمات کیفیت تصویر سند
         */
        image: {
            type: "jpeg",
            quality: 0.98,
        },

        /**
         * تنظیمات تبدیل HTML به تصویر
         */
        html2canvas: {
            scale: 2,
            useCORS: true,
            backgroundColor: "#ffffff",
        },

        /**
         * تنظیمات صفحه PDF
         *
         * unit:
         * واحد اندازه‌گیری میلی‌متر.
         *
         * format:
         * اندازه کاغذ A5.
         *
         * orientation:
         * جهت افقی (landscape) یا عمودی (portrait).
         */
        jsPDF: {
            unit: "mm",
            format: "a5",
            orientation: "landscape",
        },
    };

    /**
     * اجرای فرایند تولید و دانلود PDF
     *
     * ابتدا عنصر HTML به کتابخانه html2pdf داده می‌شود،
     * سپس تنظیمات اعمال شده و فایل نهایی دانلود می‌شود.
     */
    try {
        await html2pdf().set(options).from(container.querySelector("#scopo-pdf")).save();
    } catch (error) {
        /**
         * ثبت جزئیات خطا در کنسول مرورگر
         * و نمایش پیام خطا به کاربر
         */
        console.error("PDF export error:", error);

        alert("PDF generation failed!");
    } finally {
        /**
         * پاک‌سازی DOM پس از اتمام عملیات
         *
         * چه دانلود موفق باشد و چه خطا رخ دهد،
         * عنصر موقت PDF از صفحه حذف خواهد شد.
         */
        container.remove();
    }
}

/**
 * اتصال تابع به شیء window
 *
 * این اتصال باعث می‌شود تابع از طریق HTML
 * و رویدادهایی مانند onclick قابل دسترسی باشد.
 *
 * @global
 * @function window.printRecipe
 */
window.printRecipe = printRecipe;
