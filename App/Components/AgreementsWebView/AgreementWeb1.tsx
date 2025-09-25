import {useEffect, useState} from 'react';
import {useDispatch} from 'react-redux';
import {Colors} from '../../Themes';
const boldText = Colors.white;
const lightText = Colors.lightText;
const backgroundColor = Colors.black;
const Agreement1 = (
  vehicleData,
  DATEOFAGREEMENT,
  EXPECTEDDATEOFAGREEMENT,
  Buyer_SellerAdress,
  sellerPrice,
  lienAmount,
  lienAmountMember,
  balanced,
  inputfieldValue,
  Signature1,
  type,
  orderRequiredDetail,
  intial1,
  intial2,
  intial3,
  intial4,
  intial5
) => {
  const [init, setinit] = useState('asdf');
  const [bodyType, setBodyType] = useState('');
 

  useEffect(() => {
    const bodyTypeUpper = vehicleData?.bodyType.toUpperCase();
    setBodyType(bodyTypeUpper);
    setinit(inputfieldValue);
  }, [inputfieldValue, orderRequiredDetail]);

  return {
    html: `<html>
      <script  type = "text/javascript">
      function myfun(id) {

          if(id===1)
          {
          document.getElementById("init1").innerHTML = ${JSON.stringify(init)};
          }
          if(id===2)
          {
          document.getElementById("init2").innerHTML = ${JSON.stringify(init)};
          }
          if(id===3)
          {
          document.getElementById("init3").innerHTML = ${JSON.stringify(init)};
          }
          if(id===4)
          {
          document.getElementById("init4").innerHTML = ${JSON.stringify(init)};
          }
          if(id===5)
          {
          document.getElementById("init5").innerHTML = ${JSON.stringify(init)};
          }

          window.ReactNativeWebView.postMessage(id)
      }
      </script>
        <!-- <link rel="preconnect" href="https://fonts.gstatic.com"> -->
        <link href="https://fonts.googleapis.com/css2?family=Comfortaa:wght@300;400;500;600;700&display=swap" rel="stylesheet">
        <title>Document Title</title>
        <head>
            <style>

                body {
                    font-family: sans-serif;
                    font-size: 10pt;
                    background-color: ${backgroundColor};
                }

                p {
                    margin: 0pt;
                }

                table.items {
                    border: 0.1mm solid #e7e7e7;
                }

                td {
                    vertical-align: top;
                }

                .items td {
                    border-left: 0.1mm solid #e7e7e7;
                    border-right: 0.1mm solid #e7e7e7;
                }

                table thead td {
                    text-align: center;
                    border: 0.1mm solid #e7e7e7;
                }

                .items td.blanktotal {
                    background-color: ${backgroundColor};
                    border: 0.1mm solid #e7e7e7;
                    background-color: ${backgroundColor};
                    border: 0mm none #e7e7e7;
                    border-top: 0.1mm solid #e7e7e7;
                    border-right: 0.1mm solid #e7e7e7;
                }

                .items td.totals {
                    text-align: right;
                    border: 0.1mm solid #e7e7e7;
                }

                .items td.cost {
                    text-align: "."center;
                }

                input,
                .hide,
                .content,
                    input:checked ~ .show{
                    display:block;
                }
                input:checked ~ .hide,
                input:checked ~ .content{
                    display:block;
                }

                input {
                    /* width: 18px;
                    height: 18px; */
                    margin-top: .25em;
                    vertical-align: top;
                    /* background-color: #151515;
                    border: 1px solid #383838; */
                    background-repeat: no-repeat;
                    background-position: center;
                    background-size: contain;
                    border: 1px solid rgba(0,0,0,.25);
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    -webkit-print-color-adjust: exact;
                    color-adjust: exact;
                    background-color: ${backgroundColor};
                    border: 1px solid #383838;
                    -webkit-border-radius: 3px;
                    -moz-border-radius: 3px;
                    -ms-border-radius: 3px;
                    -o-border-radius: 3px;
                    border-radius: 3px;
                    width: 16px;
                    height: 16px;
                    float: left;
                    margin-left: 0;
                    background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAAOCAYAAAAfSC3RAAAABHNCSVQICAgIfAhkiAAAAK9JREFUKFN9koENwjAMBNMN2AQ2ADaATWAS2AQ2ADaATRiBv6qWjOM40letm1Ocf0+ttY10kY7SV6rWSj9v0nnS4yltpbe0L2Cgx3LQC5AC8LqAPfTRvh0gq4I7iK4MHMHUrb35JLuKBzOYGub9QRQjGGG+O6gCrT32pG5nrfo7AaZuR3OiEYBpVD6O1L1RVDYAI2iJuc/Zj1zqnpHh5HnkyOkqHSxctzm+MkV36fQD71g+D/yc9pkAAAAASUVORK5CYII=);
                    background-size: 8px;
                }

                input:checked {
                    background-color: ${backgroundColor};
                    border-color: #484065;
                }

                input:checked[type="checkbox"] {
                    /* background-image: url(../images/icons/checked.png); */
                    /* background-image: url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAA4AAAANCAYAAACZ3F9/AAAABHNCSVQICAgIfAhkiAAAAQpJREFUKFOd0j1LA0EQBuD3vV1JpcRWUvhPNAE5P9pYmzNdOhtr25DGTiw0jVgEREE4xebAFGm0sbA2pcEilSjcOLKHJ+Y45cwWyxbzzMzuLDHl4n9cr6dm9jXeU2s7hWEUqX17klMSmwDqhaBD70O5ALBBRdMP7DFvjnRBTHymH7a5vs3HbOt3hzrzUpLzBIEtv2EOXAzDE614sfQBlJVmaW2LDykOQy15z3IJYuUnSqDbHGYsAwBzHkzNb/A+QSO5BrCcRd/QHa66ukjILYh59bQO4S6JGpQ7q4HZz15h4nEcBqVPoJIE/oImKqYZv/CAynZepTQudxxRV8vVgOO/PkehOeYlmBp+Ah1vYByJqEqbAAAAAElFTkSuQmCC); */

                    background-image: url('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAQCAYAAAAf8/9hAAAABHNCSVQICAgIfAhkiAAAAAlwSFlzAAAAbQAAAG0BjlwfygAAABl0RVh0U29mdHdhcmUAd3d3Lmlua3NjYXBlLm9yZ5vuPBoAAACGSURBVDiNxdAxCgIxEAXQp/1eQARlT2DnObyEl9Bij2ApeDfRfgsLW1mbDawDQhILB6ZJ/vuB8KdpsK7FLW54YV+D7xjGffyCB5xy8QrXgC+Yp8AWi4KXz5ilwHE87LEpxfCcXE5LsjAcQqjHLhen6UI47seHlZZk4W8lRTiWVOE0y1pYPG/VW0IYJ55ztwAAAABJRU5ErkJggg==');
                    background-position: center;
                    background-size: 10px;
                    background-color: ${Colors.primaryButton};
                    border-color: #484065;
                }

                input:focus {
                    outline: none;
                    box-shadow: none;
                }

                /* .form-check-input {
                    width: 1.25em;
                    height: 1.25em;
                    margin-top: .125em;
                    vertical-align: top;
                    background-color: ${backgroundColor};
                    background-repeat: no-repeat;
                    background-position: center;
                    background-size: contain;
                    border: 1px solid rgba(0,0,0,.25);
                    -webkit-appearance: none;
                    -moz-appearance: none;
                    appearance: none;
                    -webkit-print-color-adjust: exact;
                    color-adjust: exact;
                    transition: background-color .15s ease-in-out,background-position .15s ease-in-out,border-color .15s ease-in-out,box-shadow .15s ease-in-out;
                }

                .form-check-input:focus {
                    outline: none;
                    box-shadow: none;
                }

                strong {
                    display: inline-block;
                    height: 30px;
                    width: 100%;
                    background-color: red;
                }

                .select-option {
                    display: -webkit-flex;
                    display: -moz-flex;
                    display: -ms-flex;
                    display: flex;
                    flex-wrap: wrap;
                    align-items: center;
                    justify-content: flex-start;
                    position: relative;
                }

                .select-option .form-check {
                    margin-right: 15px;
                    padding-left: 0;
                    margin-right: 30px;
                }

                .select-option .form-check-label {
                   color: ${boldText};
                    text-transform: uppercase;
                    font-size: 10px;
                    font-weight: lighter;
                    font-family: "Interstate";
                    text-align: left;
                    position: relative;
                    display: inline-block;
                    margin-left: 20px;
                    top: 7px;
                }

                .select-option .form-check-input {
                    background-color: #151515;
                    border: 1px solid #383838;
                    -webkit-border-radius: 3px;
                    -moz-border-radius: 3px;
                    -ms-border-radius: 3px;
                    -o-border-radius: 3px;
                    border-radius: 3px;
                    width: 22px;
                    height: 22px;
                    float: left;
                    margin-left: 0;
                }

                .select-option .form-check-input:checked {
                    background-image: url("../images/icons/checked.png");
                    background-position: center;
                    background-size: 14px;
                    background-color: transparent;
                    border-color: #484065;
                }

                .form-check:last-of-type {
                    margin-right: 0;
                }

                .select-option .title {
                    font-size: 10px;
                    font-weight: normal;color: ${boldText};
                    font-family: "Interstate";
                    text-align: left;
                   color: ${boldText};
                    position: relative;
                    text-transform: uppercase;
                    line-height: 22px;
                }

                .date_info {
                    margin-bottom: 30px;
                }

                .date_info .date_title {
                    display: block;
                    list-style-type: none;
                    padding-left: 0;
                }
                .date_info .date_title li {
                    font-size: 10px;
                    text-transform: uppercase;
                   color: ${boldText};
                    display: -webkit-flex;
                    display: -moz-flex;
                    display: -ms-flex;
                    display: flex;
                    flex-wrap: wrap;
                    justify-content: flex-start;
                    align-items: center;
                    margin-bottom: 10px;
                }

                .date_info .date_title li .left {
                    display: inline-block;
                    width: 50%;
                }

                .date_info .date_title li .right {
                    display: inline-block;
                    width: 50%;
                    color: #808080;
                } */

                .text-capitalize {
                    text-transform: capitalize !important;
                }
            </style>

        </head>

        <body>
            <div class="wrapper" style="max-width: 980px; margin: 0 auto">

            <table width="100%" style="font-family: sans-serif;" cellpadding="10">
                <tr style="display: flex;">
                    <td width="100%" style="color: ${boldText}; text-align: left; font-size: 10px; text-transform: none; font-weight: bold; font-family: 'Comfortaa'; padding: 15px 0 0 0;">
                        <span style="color: ${boldText}; font-family: 'Comfortaa'; font-size: 15px; line-height: 22px; display: block; text-transform: none;">Please review the details of your order before proceeding. Once confirmed and submitted, the vehicle’s listing Venddor will contact you shortly thereafter to fine-tune any remaining details.</span>
                    </td>
                </tr>
            </table>

                <table width="100%" style="font-family: sans-serif;" cellpadding="10">
                    <tr style="display: flex;">
                        <td width="30%" style=" text-align: center; padding: 20px 0px 0px 0;">
                          
                           <img width="40" height="30" alt="Logo" align="left" border="0" src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAB4AAAAeCAYAAAA7MK6iAAAABHNCSVQICAgIfAhkiAAAB75JREFUSEuNl/tXFOcZx78zsxd22UUECsYghBAuJl6rx1OCsXoUixLEJjWpNsByE9JWPP7e057+CZb2qEUQITZtiNGGFsQETYiXxhxJhaMCkYuIkBBuujfYmZ3pe5nBRYl1ljnDzrzzft7v837f531WwDMeBw8eTPN5ZjPlgLrVbBZXWmzmJPpqwC8PyLLaZbaIbXaH9fLhw4d7nqVL4f81KimpyBeg/U6AGD8x5rFPT/gwPeknp4+9GhllJ6cNkdF2RMc6fJqmDmuC+MeamiN/e1rfTwW7Csuv+twzK6+29YdrqtGNAPaS8aYGkD9yaOwqkvsZWck+e7j567r66o0/BF8QXFRQ/gvnIuvfr7UPSMP907Q7CAJvqmPnk+ewBK5RvIZlyYux/rUXFO8D/1u19dVnHh/AE+DiwrK3ZFk7/nlzj1MNEoxAoBRMJRK4gecd0W8cxD46lP+vQjQBm3emukWz5KqrO/ZRKHwemCpVFKX2YlOvk6vUoQzI4RzNB8EjHAJmeJVBDTjI9y256R7JIuTX1f317KMJCxlG5YFK5UzD15IW5FARkg6nWH6PB3s+WNerAymUw+nHUJ73zmqlqupP5ifA1Ejd/x35yXD/AwKQGNRitsLpdMJqsTLFQUWF2+1h11DFVLwt3IYwm5X0qyIgB+D2PMTM7MzcIBKSI5G6KvayYTgWL7pk3FP+I1c+6Q+nUIFARXJduuQ5bN+ehYSEBAbyef1obf4UA/1DUFXuZTq/zggHdr6ehWWJ8Sz0I6OjaGtrw8DgIFQtSFqQk0Qgc3uyzxlhKT1+4tj7DFxa8m5Pa2NXqqbRcHIoVRwXuwSF+YXIyMiAJJmgyDI++vBjtDS3YnY2wO1FBpSWnoLfVlYgKjqKDCiIjo4O1NXXYejeXT3cFBwEnamsN9N7a2qPpQk8IwU6mj/oslOgoVaECWEWG3Zk5yInexcWORcxw3Tf7kZNTS0mpyYZ2CRJ2JmzE7m5uZBECR6vG+fbzuFs02n4Z7wEHOSqmXIVOb9c4ScZbpVQVlJRPDHmrbn22WCIWhNTLQkmvJy2GnvyfoWkxJcYyOP14MTJavR+083C7YyIQFlRBZJf5M+HR4bQePY93Lh5HUFNIVB6UqjCwr1hywuIirEXCa78/aeG+ib29XaNzQNTqEjOyIgY7P7ZXqxfk0nMZiEwFRfaz+P8hX9BCcpITV6Owr37YbPZISsyOm99hcamk5h8ME6AMoETxQzK5zltdSzik6JOCWXFFZ3Xr9xdOXbfw1QKBCaRMFMohZskCzLWbkNW5m4yiGhmpuFvh9Bw+ihx7jRytu5B5rotzHxu7zQuXG3C59dayKACBCoztUEG5orj4p348caEDuE3vz7gbmnsdARmSKbRwXR+KZSdohlLY5Kwa3MBEpemsbUcUGbxYUs1Rr8fRkFeJX4UvZR1Ovr9IM601eDed30szAuBLTYR2XtWeOaBuaOJWh3MVZuJyezYuu5trE3dRNa0jc1lx+12DIzcwu7NZcTxEgnzLLr6rqLlPw2YCRBTsTA/HuogzDYJOyj4Uajdc4lDJDBjjimYfk9ftgFbVr2NxY44lr2mPWN46J1EQlw6C7/bP4WLN97HzbuXoTBDcTALtW4ukKjExkdgHQ21K7/01N2+SWYuniK56rl5JqFmJrPHYtuKYiTEvMIGxTdBnkBp5/envsG5G0cx7fuWOTmo6qFmy0k3F7FZ2qo4Yq7FxFxkOY2PeWq+vDjAEwfdGJ4IN51rC9Yn5mHN8ztgNYUzpJG5ZHUWnfdb8eVAIxQ1oKukaimcqGeZi7s6Y+uLZDmFu/QEMtvx73902tnGwLKWiSk3VIskMdB7zzmXY1NiKSLDnp/bn2mKdAfG8dngEYw8vMmXj75+qZsfJQ96X8Xre1f7rWHSSp6ri8p7z53uSoFK91+eMo0MxueaL7MwyYmMJSVIdGxgpqOqaWK45+3ApZEj8AfdTJmRNKhamqcpkN4nSpD9xis9NSeOpeubxLv73NP+6kutvUz1XNrUc3boQBLCNyDJsQkWgbtbIQYa8LRj0HuFQ/UUGZoqGZg8eS071RceYS2qrT36wVwh4Movu9zdNfrq0J0pfZ75RsG3SL550K3RLFphk6KYwehBQ+lTJiFrxhZI4Vwhn1vyjfyfmBKF1BVLvjjZUL2JmzLkOHCgUj7TcN2kKXrJM68YCK1G9CqEvfuo7GEFwFwFwoEULJkF7Nq3Rv7zX6osBm4euLig7OeyotW3fXzLwUod5nCj5uIFHy996D3D0wacqtRLHwOuh3hb3sseYtB9dQ3HmhYE05suV/kbSkA52d7c4wgqfL+lIFG/zit7jF4YkK5rDqehpm43EaU/zSH1lqi9c6L++D9Do7tgeety7d/tdIY1fvXFgGnozqSu1Kg0+QwZ1SYH8uLaKPDoNTElGuteTZQ9DwNvhir9QcWho3IVlF3yeeW1Vz69Y1eDGi/zjOoytKE+1ypRKUoCMrNSfGE203XDSE80fdxcCzUoLSrfqwnCH0ySmDD+nds2PcF/vkyNe1nzxTHh7CcMvUbFOvxBJThE2v+eLpmF+nsmxaEvHjp06CXPA/9GUuxvs4RJy81mKZU+l+Vg76xfvm21mj6x2k2Xqqqq+p4GNJ79DyLNCVizcmyUAAAAAElFTkSuQmCC'/>

                            

                         

                        </td>
                        <td width="40%"
                            style="color: ${boldText}; text-align: center; font-size: 16px; text-transform: uppercase; font-weight: bold; font-family: 'Comfortaa'; padding: 30px 15px 15px 0;">
                           ${
                             type === 'Listing'
                               ? `<span>MOTOR VEHICLE LISTING AGREEMENT</span>`
                               : `<span>MOTOR VEHICLE SELLING AGREEMENT</span>`
                           }

                        </td>
                    </tr>
                    <tr>
                        <td height="10" style="font-size: 0px; line-height: 10px; height: 10px; padding: 0px;">&nbsp;</td>
                    </tr>
                </table>

                <table width="100%" style="font-family: sans-serif; border-spacing: 0;" cellpadding="10">
                    <tr style="">
                        <!-- <td width="49%" style="border: 0.1mm solid ${backgroundColor};"</td>
                        <td width="2%">&nbsp;</td> -->
                        <td width="50%" style="border: none; text-align: left;color: ${boldText}; padding: 0;"></td>
                        <td width="50%" style="border: 0.1mm solid #e7e7e7; text-align: left;color: ${boldText}; padding: 0;">
                            <table width="100%" align="right">
                                <tbody>
                                    <tr>
                                        <td width="50%">
                                            <div class="select-option" style="padding-left: 20px;">
                                                <div class="form-check" style="margin-right: 20px; float: left;">
                                                    <input class="form-check-input" type="checkbox"  disabled
                                                    }">
                                                    <label disabled style="font-size: 10px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; display: inline-block; text-align: left; text-transform: uppercase; position: relative; top: 8px; margin-left: 10px;">
                                                        New
                                                    </label>
                                                </div>
                                                <div class="form-check" style="margin-right: 20px; float: left;">
                                                    <input disabled class="form-check-input" type="checkbox" value="2" id="pre_owned" checked="">
                                                    <label class="form-check-label" disabled for="pre_owned" style="font-size: 10px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; display: inline-block; text-align: left; text-transform: uppercase; position: relative; top: 8px; margin-left: 10px;">
                                                        Pre-Owned
                                                    </label>
                                                </div>
                                            </div>
                                        </td>
                                        <td style="border-left: 0.1mm solid #e7e7e7;" width="50%">
                                            <div class="select-option" style="">
                                                <div class="title form-check" style="top: 5.5px; font-size: 10px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; display: inline-block; text-align: left; text-transform: uppercase; position: relative; margin-left: 10px; margin-right: 20px;">
                                                    <span class="left">Deal#</span>
                                                    <span class="right">N/A</span>
                                                </div>
                                            </div>
                                        </td>
                                    </tr>
                                    <!-- <tr>
                                    </tr> -->
                                </tbody>
                            </table>
                        </td>
                    </tr>
                </table>
                <!-- <br>  -->
                <table class="items" width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                    <tbody>
                        <!-- ITEMS HERE -->
                        <tr>
                            <td style="padding: 0px;" width="50%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">

                                    <tbody>
                                        <tr>
                                            <td width="50%" style="background-color: ${backgroundColor}">
                                                <strong style="display: block; margin-top: 0; padding-left: 20px;">
                                                    <span style="display: block; font-size: 11px; font-weight: bold; color:${boldText};font-family: 'Comfortaa'; margin-bottom: 0px; text-transform: uppercase;">Date of Agreement (dd/mm/yyyy)</span>
                                                </strong>
                                            </td>
                                            <td width="50%">
                                                <strong style="display: block; margin-top: 0; padding-left: 20px;">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 0px;">${DATEOFAGREEMENT}</span>
                                                </strong>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td width="50%" style="background-color: ${backgroundColor}; border-top: 0.1mm solid #e7e7e7;">
                                                <strong style="display: block; margin-top: 0; padding-left: 20px;">
                                                    <span style="display: block; font-size: 11px; color:${boldText};font-weight: bold; font-family: 'Comfortaa'; margin-bottom: 0px; text-transform: uppercase;">EXPECTED DELIVERY DATE (dd/mm/yyyy)</span>
                                                </strong>
                                            </td>
                                            <td width="50%" style="border-top: 0.1mm solid #e7e7e7;">
                                                <strong style="display: block; margin-top: 0; padding-left: 20px;">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 0px;">${EXPECTEDDATEOFAGREEMENT}</span>
                                                </strong>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        <!-- <tr>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                        </tr> -->
                    </tbody>
                </table>

                <!-- <br> -->

                <table class="items" width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                    <!-- <thead>
                        <tr>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                        </tr>
                    </thead> -->
                    <tbody>
                        <!-- ITEMS HERE -->
                        <tr>
                            <td style="padding: 0px; line-height: 20px;" width="50%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="100%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText};">BUYER NAME & ADDRESS</td>
                                            <!-- <td width="50%" style="text-align: left; background-color: ${backgroundColor}; font-size: 10px; font-weight: bold; font-family: 'Interstate';color: ${boldText};"></td> -->
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px;">
                                                <strong style="display: block">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      orderRequiredDetail?.data?.buyer
        ? orderRequiredDetail?.data?.buyer?.firstName +
          ' ' +
          orderRequiredDetail?.data?.buyer?.lastName
        : 'Vendde Corp.'
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      orderRequiredDetail?.data?.buyer?.userAddress
        ? orderRequiredDetail?.data?.buyer?.userAddress?.city +
          ',' +
          orderRequiredDetail?.data?.buyer?.userAddress?.street
        : '8 Clarence Street'
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;"> ${
      orderRequiredDetail?.data?.buyer?.userAddress
        ? orderRequiredDetail?.data?.buyer?.userAddress?.province +
          ',' +
          orderRequiredDetail?.data?.buyer?.userAddress?.provinceAbrivation
        : 'Kingston,On,'
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      orderRequiredDetail?.data?.buyer?.userAddress
        ? orderRequiredDetail?.data?.buyer?.userAddress?.postalCode
        : 'K7L 5H8'
    }, Canada</span>
                                                </strong>
                                                <strong style="display: block; margin-top: 15px;">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">OMVIC#   HST#765267265RT0001</span>
                                                </strong>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                            <td style="padding: 0px; line-height: 20px;" width="50%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="50%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText};">SELLERS NAME & ADDRESS</td>
                                            <td width="50%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText};">CO-SELLER NAME & ADDRESS</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px;">
                                                <strong style="display: block">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      Buyer_SellerAdress?.name
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      Buyer_SellerAdress?.Address
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      Buyer_SellerAdress?.detail
    }</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      Buyer_SellerAdress?.Loc + ' , ' + 'Canada'
    }</span>
                                                </strong>
                                                <strong style="display: block; margin-top: 15px;">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">N/A</span>
                                                </strong>
                                            </td>
                                            <td style="padding: 15px 15px 15px 25px;">
                                                <strong style="display: block">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">N/A</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">N/A</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">N/A</span>
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">N/A</span>
                                                </strong>
                                                <strong style="display: block; margin-top: 15px;">
                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa';">N/A</span>
                                                </strong>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>

                        </tr>
                        <!-- <tr>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                        </tr> -->
                    </tbody>
                </table>

                <br>

                <table class="items" width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                    <!-- <thead>
                        <tr>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                        </tr>
                    </thead> -->
                    <tbody>
                        <!-- ITEMS HERE -->
                        <tr>
                            <td style="padding: 0px; line-height: 20px;" width="100%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="50%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText};">DESCRIPTION OF ASSETS</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px; display: flex; flex-direction: row; justify-content: space-between">
                                                <div class="col" width="50%" style="float: left; width: 45%; padding-right: 30px;">
                                                    <strong class="head" style="margin-bottom: 15px; display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; text-transform: uppercase;">Purchase</strong>
                                                    <strong style="float: left; width: 50%" align="left">
                                             
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Year</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Make</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Model</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Style</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Colour</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">V.I.N</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Vehicle Odometer</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px">Disclosures</span>
                                                    </strong>
                                                    <strong style="float: left; width: 50%" align="right"; text-transform: capitalize;>
                                                
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.year ? vehicleData?.year : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.makeName ? vehicleData?.makeName.toUpperCase() : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.modelName ? vehicleData?.modelName.toUpperCase() : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      bodyType ? bodyType.toUpperCase() : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.exteriorColor
        ? vehicleData?.exteriorColor.toUpperCase()
        : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.vin ? vehicleData?.vin : 'N/A'
    }</span>
                                                        <span style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;">${
      vehicleData?.milage ? vehicleData?.milage : 'N/A'
    }</span>
                                                        <span class="text-capitalize" style="display: block; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;text-transform:capitalize;">${
      vehicleData?.declarations ? vehicleData?.declarations?.split(',') : 'N/A'
    }</span>
                                                    </strong>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        <!-- <tr>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                        </tr> -->
                    </tbody>
                </table>

                <br>

                 <table class="items" width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                    <!-- <thead>
                        <tr>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                        </tr>
                    </thead> -->
                    <tbody>
                        <!-- ITEMS HERE -->
                        <tr>
                            <td style="padding: 0px; line-height: 20px;" width="50%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="100%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; border-right: 0; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; text-transform: uppercase;">Selling Price</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px; display: flex; flex-direction: row; justify-content: space-between; border: none;">

                                                 <div class="col" width="50%" style="float: left; width: 100%; padding-right: 30px; min-height: 100px;">
                                                    <strong style="width: 50%" align="left">
                                                        <span style="display: block; font-size: 13px; font-weight: bold; font-family: 'Comfortaa'; text-transform: uppercase; margin-bottom: 15px; width: 100%; clear: both;">
                                                            <strong style="float: left;">
                                                                <span style="color: ${boldText}">Total Selling Pricing</span>
                                                            </strong>

                                                            <strong style="float: none; text-align: right;">
                                                                <span style="display: block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;"><strong style="width: 8%; text-align: left; display: inline-block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Interstate'">$</strong> <strong style="width: 40px; display: inline-block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Interstate'; margin-bottom: 10px;">${sellerPrice}</strong></span>
                                                            </strong>
                                                        </span>
                                                        <span style="display: inline-block; font-size: 13px; font-weight: bold; font-family: 'Comfortaa'; margin-bottom: 6px; margin-bottom: 15px; width: 100%; clear: both;">
                                                            <strong style="float: left;">
                                                                <span style="margin-bottom: 11px; display: block; text-transform: uppercase;color: ${boldText}">Total Lien Amount Remaining</span>

                                                            </strong>

                                                            <strong style="float: none; text-align: right;">
                                                                <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;"><strong style="width: 8%; text-align: left; display: inline-block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'">$</strong> <strong style="width: 40px; display: inline-block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 10px;">${lienAmount}</strong></span>
                                                            </strong>
                                                        </span>
                                                    
                                                        <span style="display: inline-block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; margin-bottom: 6px; margin-bottom: 15px; width: 100%; clear: both;">
                                                            <strong style="float: left;">
                                                                <span style="margin-bottom: 11px; display: block; text-transform: uppercase;color: ${boldText}">LIEN BALANCE TO BE PAID BY MEMBER</span>
                                                            </strong>

                                                            <strong style="float: none; text-align: right;">
                                                                <span style="display: block;  font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 6px;"><strong style="width: 8%; text-align: left; display: inline-block; font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'">$</strong> <strong style="width: 40px; display: inline-block;  font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 10px;">${
      lienAmountMember ? lienAmountMember : 0.0
    }</strong></span>
                                                            </strong>
                                                        
                                                                                                                       
                                                        </span>
                                                    </strong>
                                                    
                                                    
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td style="padding: 15px 50px 15px 25px; display: flex; flex-direction: row; justify-content: space-between; border: none  ">
                                                <span style="float: left; width: 50%;color: ${boldText}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; text-transform: uppercase;" align="left;">Balance</span>

                                                <span style="display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; float: left; width: 50%" align="right"><strong style="width: 8%; text-align: left; display: inline-block;  font-size: 16px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa' ">$</strong> <strong style="width: 40px; color: ${boldText}; display: inline-block;  font-size: 16px; font-weight: bold; font-family: 'Comfortaa'; width:55px">${balanced}</strong></span>
                                            </td>

                                        </tr>
                                    </tfoot>
                                </table>
                            </td>
                            <td style="padding: 0px; line-height: 20px;" width="50%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="100%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; border-left: none; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText};">PAYMENT TERMS</td>
                                            <!-- <td width="50%" style="text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Interstate';color: ${boldText};"></td> -->
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px; display: flex; flex-direction: row; justify-content: space-between; border: none;">

                                                 <div class="col" width="50%" style="float: left; width: 100%; padding-right: 30px; min-height: 100px;">
                                                    <strong style="float: left; width: 70%" align="left">
                                                        <span style="display: inline-block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; margin-bottom: 6px; margin-bottom: 15px; width: 100%; clear: both;">
                                                            <strong style="float: left; margin-bottom: 11px;">
                                                                <strong style="display: block">
                                                                    <span style="display: block; font-size: 11px; line-height: 14px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 2px;">Assigned value by Vendde for the asset above at the time of transaction.</span>
                                                                </strong>
                                                            </strong>
                                                            <strong style="float: left; margin-bottom: 11px;">
                                                                <strong style="display: block">
                                                                    <span style="display: block; font-size: 11px; line-height: 14px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 2px;">Balance pay able to the lending financial institution as of today’s date. This balance will reduce as payments are made.</span>
                                                                </strong>
                                                            </strong>
                                                            <strong style="float: left">
                                                                <strong style="display: block">
                                                                    <span style="display: block; font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; margin-bottom: 2px;">Balance will be paid by Vendde within 7 business days after delivery of selling member’s asset.</span>
                                                                </strong>
                                                            </strong>
                                                           
                                                        </span>
                                                    </strong>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>

                                    <tfoot>
                                        <tr>
                                            <td style="padding: 15px 50px 15px 25px; border: none;">
                                                <span style="float: left; width: 70%;color: ${boldText}; font-size: 11px; font-weight: light; font-family: 'Comfortaa'; line-height: 12px;" align="left">Payable to member 7 days after delivery to buying member.</span>
                                            </td>

                                        </tr>
                                    </tfoot>
                                </table>
                            </td>
                        </tr>
                        <!-- <tr>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                        </tr> -->
                    </tbody>
                </table>

                <br>

                <table class="items" width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                    <!-- <thead>
                        <tr>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                            <td width="50%" style="text-align: left;"><strong></strong></td>
                        </tr>
                    </thead> -->
                    <tbody>
                        <!-- ITEMS HERE -->
                        <tr>
                            <td style="padding: 0px; line-height: 20px;" width="100%">
                                <table width="100%" style="font-size: 14px; border-collapse: collapse;" cellpadding="8">
                                    <thead>
                                        <tr>
                                            <td width="50%" style="padding-left: 25px; text-align: left; background-color: ${backgroundColor}; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; text-transform: uppercase">Notes & Signatures</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td style="padding: 15px 15px 15px 25px; display: flex; flex-direction: row; justify-content: space-between">
                                                <div class="col" width="50%" style="float: left; width: 45%; padding-right: 30px;">
                                                    <table style="border: none">
                                                        <tbody>
                                                            <tr>
                                                                <td    style="font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 20px">I, <b style="font-weight: bold; font-family: 'Comfortaa'">${
      Buyer_SellerAdress?.name
    }</b>, understand the payment terms</td>
                                                                <td style="border: none">
                                                                    <strong  >
                                                                        <text id='init1' onclick="myfun(1);" class="large" style="display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; padding-bottom: 6px; border-bottom: 2px solid #888;color: ${boldText}; text-align: center;" >${
      Signature1[4].init1
    }</text>
                                                                    </strong>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td style="font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 20px">Listing agreement has been received and reviewed.</td>
                                                                <td style="border: none">
                                                                    <strong>
                                                                        <span id='init2'   onclick="myfun(2)" class="large" style="display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; padding-bottom: 6px;color: ${boldText}; border-bottom: 2px solid #888; text-align: center;">${
      Signature1[4].init2
    }</span>
                                                                    </strong>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td style="font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 20px">I have received and reviewed the vehicle information required under the Motor Vehicle Dealers Act,2002.</td>
                                                                <td style="border: none">
                                                                    <strong>
                                                                        <span id='init3'  onclick="myfun(3)" class="large" style="display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa'; padding-bottom: 6px;color: ${boldText}; border-bottom: 2px solid #888; text-align: center;">${
      Signature1[4].init3
    }</span>
                                                                    </strong>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td style="font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 20px">Privacy statement has been received and reviewed.</td>
                                                                <td style="border: none">
                                                                    <strong>
                                                                        <span id='init4'  onclick="myfun(4)" class="large" style="  display: inline-block;
                                                                        width: 20px;  font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; padding-bottom: 6px; border-bottom: 2px solid #888; text-align: center;">${
      Signature1[4].init4
    }</span>
                                                                    </strong>
                                                                </td>
                                                            </tr>
                                                            <tr>
                                                                <td style="font-size: 11px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 20px">Sale is final. Please review the entire contract, including all attached statements, before fullysigning. This contract is final and binding once you have signed it unless Vendde has failed to comply with certain legal obligations.No other promises or terms have been made to me that have not been a part of this contract.</td>
                                                                <td style="border: none; vertical-align: bottom; position: relative; bottom: 10px;">
                                                                    <strong>
                                                                        <span id='init5'  onclick="myfun(5)" class="large" style="display: block; font-size: 11px; font-weight: bold; font-family: 'Comfortaa';color: ${boldText}; padding-bottom: 6px; border-bottom: 2px solid #888; text-align: center;">${
      Signature1[4].init5
    }</span>
                                                                    </strong>
                                                                </td>
                                                            </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                                <div>
                                                    <table  class="table table-responsive" style="border-spacing: 0; margin-top: 10px" width="100%">
                                                    <thead>
                                                    <tr style="">
                                                    <th style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;background-color: ${
      orderRequiredDetail?.data?.buyerSignature ? 'white' : 'black'
    };">
                                                    <img  src="${
                                                      orderRequiredDetail?.data
                                                        ?.buyerSignature
                                                    }" onerror="this.onerror=null;this.src='https://wallpaperaccess.com/full/1595904.jpg';"  width="100" height: auto alt="image" align="center" border="0" padding-bottom:5px border-bottom: 1px solid #888; />
                                                    </th>
                                               
                                                    <th style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center; ">
                                                      ${
                                                        orderRequiredDetail
                                                          ?.data?.buyer
                                                          ? orderRequiredDetail
                                                              ?.data?.buyer
                                                              ?.firstName +
                                                            ' ' +
                                                            orderRequiredDetail
                                                              ?.data?.buyer
                                                              ?.lastName
                                                          : ' '
                                                      }
                                                    
                                                        <th style="border-bottom: 1px solid #888; font-size: 12px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;"></th>
                                                    </tr>
                                                    </thead>
                                                        <tbody>
                                                        <tr>
                                                            
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: left; padding-left: 10px; text-transform: uppercase; width: 100px">Buyers Signature</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase">Name</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase;">License No.</td>
                                                        </tr>
                                                        </tbody>
                                                    </table>
                                                    <table class="table table-responsive" style="border-spacing: 0; margin-top: 10px" width="100%">
                                                        <thead>
                                                        <tr style="">
                                                        <th style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;background-color: ${
      orderRequiredDetail?.data?.dealerSignature ? 'white' : 'black'
    };">
                                                        <img  src="${
                                                          orderRequiredDetail
                                                            ?.data
                                                            ?.dealerSignature
                                                        }" onerror="this.onerror=null;this.src='https://wallpaperaccess.com/full/1595904.jpg';"  width="100" height: auto alt="image" align="center" border="0" padding-bottom:5px border-bottom: 1px solid #888; />
                                                        </th>
                                                   
                                                        <th style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center; ">
                                                          ${
                                                            orderRequiredDetail
                                                              ?.data?.buyer
                                                              ? orderRequiredDetail
                                                                  ?.data?.dealer
                                                                  ?.firstName +
                                                                ' ' +
                                                                orderRequiredDetail
                                                                  ?.data?.dealer
                                                                  ?.lastName
                                                              : ' '
                                                          }
                                                        
                                                            <th style="border-bottom: 1px solid #888; font-size: 12px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;"></th>
                                                        </tr>
                                                        </thead>
                                                        <tbody>
                                                        <tr>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: left; padding-left: 10px; text-transform: uppercase; width: 100px">Dealer Signature</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase;">Name</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase;">License No.</td>
                                                        </tr>
                                                        </tbody>
                                                    </table>
                                                    <table class="table table-responsive" style="border-spacing: 0; margin-top: 10px" width="100%">
                                                        <thead>
                                                        <tr style="">
                                                        <th style="color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;background-color: ${
      Signature1[2].signature ? 'white' : 'black'
    }; border-bottom: 1px solid #888">
                                                        <img src="${
                                                          Signature1[2]
                                                            .signature
                                                        }" onerror="this.onerror=null;this.src='https://wallpaperaccess.com/full/1595904.jpg';" width="100" height=auto;alt="image" align="center" border="0"  padding-bottom: 10px;border-bottom: 1px solid #888; /></th>
                                                            <th  style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center; ">${
      Signature1[2].Name
    }</th>
                                                            <th style="border-bottom: 1px solid #888; font-size: 12px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;">${
      Signature1[2].DATE
    }</th>
                                                        </tr>
                                                        </thead>
                                                        <tbody>
                                                        <tr>
                                                        <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: left; padding-left: 10px; text-transform: uppercase; width: 100px">Seller Signature</td>
                                                        <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase;width: 80px">Name</td>
                                                        <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase">Date</td>
                                                        </tr>
                                                        </tbody>

                                                    </table>
                                                    <table class="table table-responsive" style="border-spacing: 0; margin-top: 10px" width="100%">
                                                        <thead>
                                                        <tr style="">
                                                        <th style="border-bottom: 1px solid #888; color: ${boldText}; font-size: 10px; font-weight: normal; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;"></th>
                                                            <th style="border-bottom: 1px solid #888; font-size: 12px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;">${
      Signature1[1].Name
    }</th>
                                                            <th style="border-bottom: 1px solid #888; font-size: 12px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 2px; line-height: 16px; padding-right: 40px; text-align: center;">${
      Signature1[1].DATE
    }</th>
                                                        </tr>
                                                        </thead>
                                                        <tbody>
                                                        <tr>
                                                        <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: left; padding-left: 10px; text-transform: uppercase; width: 100px;">CO-Seller Signature</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase; width: 85px">Name</td>
                                                            <td style="border: none; font-size: 10px; font-weight: normal;color: ${boldText}; font-family: 'Comfortaa'; padding-bottom: 10px; line-height: 16px; border: none; padding-right: 40px; text-align: center; text-transform: uppercase;">License No.</td>
                                                        </tr>
                                                        </tbody>
                                                    </table>
                                                </div>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                        <!-- <tr>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                            <td style="padding: 0px 7px; line-height: 20px;">
                                <br>
                            </td>
                        </tr> -->
                    </tbody>
                </table>
            </div>
        </body>

        </html>`,
  };
};

export {Agreement1};
