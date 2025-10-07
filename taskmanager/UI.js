/********************************* User Interface manipulations *********************************/

const UICtrl = (function () {
    return {
        /****** Getting row collection as Array ******/
        getRowCollection: function () {
            return document.querySelectorAll('.tRow');
        },

        /****** Getting values of input fields ******/
        getInputValues: function () {
            return {
                task: document.querySelector('#nameInner').value,
                expDate: document.querySelector('#expDate').value,
                expTime: document.querySelector('#expTime').value
            }
        },

        /****** Clearing the input fields ******/
        clearInputValues: function () {
            document.querySelector('#nameInner').value = '';
            document.querySelector('#expDate').value = '';
            document.querySelector('#expTime').value = '00:00';
        },

        /****** Buttons behaviour when rename icon clicked ******/
        renameButtonsShown: function () {
            document.querySelector('#addTask').style.display = 'none';
            document.querySelector('#renameTask').style.display = 'inline-block';
            document.querySelector('#cancelRename').style.display = 'inline-block';
        },

        /****** Buttons behaviour after renaming process finished ******/
        renameButtonHidden: function () {
            document.querySelector('#addTask').style.display = 'block';
            document.querySelector('#renameTask').style.display = 'none';
            document.querySelector('#cancelRename').style.display = 'none';
        },

        /****** Drawing row in the table ******/
        drawTasksInTable: function (data) {
            let parentContainer = document.querySelector('#cont');
            let output = '';

            data.forEach(task => {
                let reversedExpDate = this.reverseDate(task.expDate.slice(5), task.expDate.substr(-3, 1));
                let time = task.expDate.slice(0, 5);
                let updatedExpTime = `${time} ${reversedExpDate}`;
                let timer = this.getTimerOnCreate(task.expDate);

                output += `
                    <tr class="tRow row ${timer.classname}">
                        <td class="${timer.bg} col-md-1">${task.id}</td>
                        <td class="${timer.bg} col-md-2">${timer.inner}</td>
                        <td class="${timer.bg} col-md-6">${task.name}</td>
                        <td class="${timer.bg} col-md-2">${updatedExpTime}</td>
                        <td class="${timer.bg} col-md-1">
                            <span style="cursor:pointer" class="mr-2"><i class="fa fa-pencil-square-o" aria-hidden="true"></i></span>
                            <span style="cursor:pointer" class="ml-2"><i class="fa fa-times" aria-hidden="true"></i></span>
                        </td>
                    </tr>
                `;
            });

            parentContainer.innerHTML = output;
        },

        /****** Displaying time-left in the DOM after new task created ******/
        getTimerOnCreate: function (expDate) {
            let now = new Date().getTime();
            let exp = new Date(expDate).getTime();
            let difference = exp - now;

            if (difference <= 0) {
                return {
                    inner: `Expired!`,
                    classname: 'row tRow table-light text-muted',
                    bg: ''
                }
            } else {
                return this.calculateTimeLeft(difference);
            }
        },

        /****** Timer displaying time left in the DOM ******/
        startTimerCount: function () {
            setInterval(() => {
                let collection = this.getRowCollection();
                collection.forEach(row => {
                    // Update logic for each row
                });
            }, 1000);
        },

        /****** Changing format of the Date ******/
        reverseDate: function (oldTimer, separator) {
            if (!!window.chrome) {
                return this.reversing(oldTimer, separator, separator === '-' ? '/' : '-');
            }
            return oldTimer;
        },

        /****** DIsplaying error messages ******/
        showAlert: function (message, firstClass, secondClass) {
            let inner = document.querySelector('#alert');
            inner.style.opacity = '1';

            if (!inner.classList.contains(firstClass) && inner.classList.contains(secondClass)) {
                inner.classList.replace(secondClass, firstClass);
            }

            inner.innerHTML = message;

            setTimeout(() => {
                inner.style.opacity = '0';
            }, 2500);
        }
    }
})();