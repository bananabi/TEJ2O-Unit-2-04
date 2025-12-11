/* Copyright (c) 2020 MTHS All rights reserved
 *
 * Created by: Arthur
 * Created on: dec 2025
 * This program shows the temperature
*/

basic.forever(function () {
    let temp = input.temperature()
    basic.showNumber(temp)
    basic.pause(1000)
})

