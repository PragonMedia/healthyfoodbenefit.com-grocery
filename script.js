document.addEventListener("DOMContentLoaded", () => {
    const chatButtons = document.querySelectorAll(".chat-button");

    chatButtons.forEach((button) => {
        button.addEventListener("click", (event) => {
            const step = event.target.getAttribute("data-form-step");
            const value = event.target.getAttribute("data-form-value");

            handleChat(step, value);
        });
    });
});

function handleChat(step, value) {
    // Implement chat handling logic based on step and value
    // Show or hide chat messages based on user responses
    console.log(`Step: ${step}, Value: ${value}`);

    // Example: Show the next agent message
    // setZip();
    if (step === "1") {
        // setZip()
        document.getElementById("userBlock1").classList.remove("hidden");
        document.getElementById("agentBlock2").classList.remove("hidden");
    }
    // Continue this logic for further steps
}

function formatPhoneNumber(phoneNumber) {
    // Ensure the phone number is a string
    phoneNumber = phoneNumber.toString();
    // Format the phone number
    const formattedPhoneNumber = phoneNumber.replace(
        /(\d{1})(\d{3})(\d{3})(\d{4})/,
        "+$1 ($2) $3-$4"
    );
    return formattedPhoneNumber;
}

function syncPhoneNumber() {
    const phoneNumberElement = document.getElementById("phone-number");
    if (phoneNumberElement) {
        // Get the current phone number from the href attribute
        const currentHref = phoneNumberElement.getAttribute("href");
        const rawPhoneNumber = currentHref.replace(/\D/g, ""); // Extract numeric part from href

        if (rawPhoneNumber.length === 11) {
            // Format the phone number
            const formattedPhoneNumber = formatPhoneNumber(rawPhoneNumber);
            // Update the text content if it's different
            if (phoneNumberElement.textContent.trim() !== formattedPhoneNumber) {
                phoneNumberElement.textContent = formattedPhoneNumber;
            }
            // Ensure href is correct
            phoneNumberElement.href = `tel:${rawPhoneNumber}`;
        }
    }
}

// Initial formatting on page load
document.addEventListener("DOMContentLoaded", (event) => {
    syncPhoneNumber();
});

// Check and update phone number format periodically
setInterval(syncPhoneNumber, 1000); // Check every second

$(document).ready(function () {
    var tempCssClass;
    var buttonValue;
    var currentStep;
    setTimeout(function () {
        $("#initTyping").remove();
        $("#msg1").removeClass("hidden").after(typingEffect());
        setTimeout(function () {
            $(".temp-typing").remove();
            $("#msg2").removeClass("hidden").after(typingEffect());
            scrollToBottom();
            setTimeout(function () {
                $(".temp-typing").remove();
                $("#msg3").removeClass("hidden").after(typingEffect());
                scrollToBottom();
                setTimeout(function () {
                    $(".temp-typing").remove();
                    $("#msg4").removeClass("hidden");
                }, 500);
            }, 500);
        }, 500);
    }, 500);
    $("button.chat-button").on("click", function () {
        currentStep = $(this).attr("data-form-step");
        buttonValue = $(this).attr("data-form-value");
        if (currentStep == 1) {
            $("#agentBlock2 .agent-chat").prepend(typingEffect());
            $("#msg4").addClass("hidden");
            $("#userBlock1").removeClass("hidden");
            scrollToBottom();
            setTimeout(function () {
                $("#agentBlock2").removeClass("hidden");
                scrollToBottom();
                setTimeout(function () {
                    $(".temp-typing").remove();
                    $("#msg6").removeClass("hidden").after(typingEffect());
                    scrollToBottom();
                    setTimeout(function () {
                        $(".temp-typing").remove();
                        $("#msg7").removeClass("hidden").after(typingEffect());
                        scrollToBottom();
                        setTimeout(function () {
                            $(".temp-typing").remove();
                            $("#msg8a").removeClass("hidden");
                            scrollToBottom();
                        }, 500);
                    }, 500);
                }, 500);
            }, 500);
        }
        if (currentStep == 2) {
            $("#agentBlock3 .agent-chat").prepend(typingEffect());
            $("#msg8a").addClass("hidden");
            $("#userBlock2").removeClass("hidden");

            var newUrl = new URL(window.location.href); // Define the URL once

            if (buttonValue == "No") {
                $("#msg9no").removeClass("hidden");
                $("#hdnApprovalStatus").val("no");
                newUrl.searchParams.delete("u65consumer"); // Remove existing 'u65consumer' if present
                newUrl.searchParams.delete("o65consumer"); // Remove existing 'o65consumer' if present
                newUrl.searchParams.set("u65consumer", "true"); // Set new parameter
            } else if (buttonValue == "64 and Under") {
                $("#msg9-64andUnder").removeClass("hidden");
                $("#hdnApprovalStatus").val("no");
                newUrl.searchParams.delete("u65consumer");
                newUrl.searchParams.delete("o65consumer");
                newUrl.searchParams.set("u65consumer", "true");
            } else if (buttonValue == "74 and Older") {
                $("#msg9-74andOlder").removeClass("hidden");
                $("#hdnApprovalStatus").val("no");
                newUrl.searchParams.delete("age");
                newUrl.searchParams.delete("age");
                newUrl.searchParams.set("age", "o65"); // Set new parameter
            } else if (buttonValue == "65 - 74") {
                $("#msg9-65to74").removeClass("hidden");
                newUrl.searchParams.delete("age");
                newUrl.searchParams.delete("age");
                newUrl.searchParams.set("age", "u65");
            } else {
                $("#msg9yes").removeClass("hidden");
                newUrl.searchParams.delete("u65consumer");
                newUrl.searchParams.delete("o65consumer");
                newUrl.searchParams.set("age", "64"); // No duplicate age
            }

            window.history.pushState(
                {
                    path: newUrl.href,
                },
                "",
                newUrl.href
            );

            // setZip()
            setRtClickId();

            scrollToBottom();
            setTimeout(function () {
                $("#agentBlock3").removeClass("hidden");
                scrollToBottom();
                setTimeout(function () {
                    $(".temp-typing").remove();
                    $("#msg10").removeClass("hidden").after(typingEffect());
                    scrollToBottom();
                    setTimeout(function () {
                        $(".temp-typing").remove();
                        $("#msg11").removeClass("hidden");
                        scrollToBottom();
                    }, 500);
                }, 500);
            }, 500);
        }

        if (currentStep == 3) {
            $("#agentBlock4 .agent-chat").prepend(typingEffect());
            $("#msg11").addClass("hidden");
            $("#userBlock3").removeClass("hidden");
            if (buttonValue == "Yes") {
                $("#msg12Yes").removeClass("hidden");
            } else if (buttonValue == "No") {
                $("#msg12No").removeClass("hidden");
                setTimeout(function () {
                    $("#agentBlock4").removeClass("hidden");
                    scrollToBottom();
                    setTimeout(function () {
                        $(".temp-typing").remove();
                        $("#msg18").removeClass("hidden");
                        scrollToBottom();
                        setTimeout(function () {
                            $("#msg19").removeClass("hidden");
                            scrollToBottom();
                            setTimeout(function () {
                                $("#msg20").removeClass("hidden");
                                scrollToBottom();
                                setTimeout(function () {
                                    $("#disconnected").removeClass("hidden");
                                    scrollToBottom();
                                }, 500);
                            }, 500);
                        }, 500);
                    }, 500);
                }, 500);
                return false;
            } else {
                $("#msg12medicare").removeClass("hidden");
                setTimeout(function () {
                    $("#agentBlock4").removeClass("hidden");
                    scrollToBottom();
                    setTimeout(function () {
                        $(".temp-typing").remove();
                        $("#msg18").removeClass("hidden").after(typingEffect());
                        scrollToBottom();
                        setTimeout(function () {
                            $(".temp-typing").remove();
                            $("#msg19").removeClass("hidden");
                            scrollToBottom();
                            setTimeout(function () {
                                $(".temp-typing").remove();
                                $("#msg20").removeClass("hidden");
                                scrollToBottom();
                                setTimeout(function () {
                                    $("#disconnected").removeClass("hidden");
                                    scrollToBottom();
                                }, 500);
                            }, 500);
                        }, 500);
                    }, 500);
                }, 500);
                return false;
            }
            scrollToBottom();
            if ($("#hdnApprovalStatus").val() == "no") {
                $("#phone-number").removeClass("hidden");
                $("#msg14disapproved").removeClass("hidden");
            } else {
                $("#phone-number").removeClass("hidden");
                $("#msg14approved").removeClass("hidden");
            }
            scrollToBottom();
            setTimeout(function () {
                $("#agentBlock4").removeClass("hidden");
                scrollToBottom();
                setTimeout(function () {
                    $(".temp-typing").remove();
                    $("#msg13").removeClass("hidden").after(typingEffect());
                    scrollToBottom();
                    setTimeout(function () {
                        $(".temp-typing").remove();
                        $("#msg14").removeClass("hidden").after(typingEffect());
                        $("#msg14approved").removeClass("hidden").after(typingEffect());
                        scrollToBottom();
                        setTimeout(function () {
                            $(".temp-typing").remove();
                            $("#msg15").removeClass("hidden").after(typingEffect());
                            scrollToBottom();
                                setTimeout(function () {
                                    $(".temp-typing").remove();
                                    $("#msg17").removeClass("hidden");
                                    scrollToBottom();
                                    setTimeout(function () {
                                        $("#disconnected").removeClass("hidden"); // Disconnect message for qualified users
                                        scrollToBottom();
                                    }, 500);
                                }, 500);
                            }, 500);
                    }, 500);
                }, 500);
            }, 500);
        }
    });
    function scrollToBottom(elementId) {
        var object = $("main");
        $("html, body").animate(
            {
                scrollTop:
                    object.offset().top + object.outerHeight() - $(window).height(),
            },
            "fast"
        );
    }
});
function typingEffect(cssClass) {
    string =
        '<div class="temp-typing bg-gray-200 p-3 rounded-lg shadow-xs mt-2 inline-block">';
    string += '<div class="typing-animation">';
    string += '<div class="typing-dot"></div>';
    string += '<div class="typing-dot"></div>';
    string += '<div class="typing-dot"></div>';
    string += "</div>";
    string += "</div>";
    return string;
}
var daysOfWeek = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
];
var months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
];
var currentDate = new Date();
var currentDayOfWeek = daysOfWeek[currentDate.getDay()];
var currentMonth = months[currentDate.getMonth()];
var currentDay = currentDate.getDate();
var currentYear = currentDate.getFullYear();
var formattedDate =
    currentDayOfWeek +
    ", " +
    ("0" + (currentDate.getMonth() + 1)).slice(-2) +
    "/" +
    ("0" + currentDay).slice(-2) +
    "/" +
    currentYear;
document.getElementById("currentDate").textContent = formattedDate;
const setRtClickId = () => {
    var anchorTag = document.getElementById("rtRef");
    var anchorUrl = new URL(anchorTag.href);
    var anchorParams = new URLSearchParams(anchorUrl.search);
    var windowUrl = new URL(window.location.href);
    var windowParams = new URLSearchParams(windowUrl.search);
    windowUrl.searchParams.set("age", "64");
    window.history.pushState(
        {
            path: windowUrl.toString(),
        },
        "",
        windowUrl.toString()
    );
    for (let pair of anchorParams.entries()) {
        windowParams.append(pair[0], pair[1]);
    }
    windowUrl.search = windowParams.toString();
    history.replaceState({}, "", windowUrl.toString());
};
const setZip = () => {
    console.log("setZip=====================");
    const newUrl = new URL(window.location.href);
    $.getJSON("https://ipapi.co/json/", function (data) {
        const zipCode = data.postal;
        if (zipCode) {
            newUrl.searchParams.set("ip_zip", zipCode);
            window.history.pushState({ path: newUrl.href }, "", newUrl.href);

            const tags = {};
            for (const [key, value] of newUrl.searchParams.entries()) {
                console.log(key, value);
                tags[key] = value;
            }
            window.retreaverNumber.replace_tags(tags);
        }
    });
};
