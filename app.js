// ======== PROJECTS DATA (108 Projects) ========
const projects = [
  // --- BEGINNER (72 projects) ---
  {id:1,title:"LED Blink",diff:"beginner",desc:"Make an LED blink on and off using Arduino. The classic first project!",code:"void setup() {\n  pinMode(13, OUTPUT);\n}\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor","Breadboard","Jumper Wires"],icon:"\uD83D\uDCA1"},
  {id:2,title:"Traffic Light",diff:"beginner",desc:"Simulate a traffic light system with red, yellow, and green LEDs.",code:"int red=11, yel=10, grn=9;\nvoid setup() {\n  pinMode(red,OUTPUT); pinMode(yel,OUTPUT); pinMode(grn,OUTPUT);\n}\nvoid loop() {\n  digitalWrite(grn,HIGH); delay(3000);\n  digitalWrite(grn,LOW); digitalWrite(yel,HIGH); delay(500);\n  digitalWrite(yel,LOW); digitalWrite(red,HIGH); delay(3000);\n  digitalWrite(red,LOW);\n}",comps:["Arduino Uno","Red LED","Yellow LED","Green LED","3x 220\u03a9 Resistors"],icon:"\uD83D\uDEA6"},
  {id:3,title:"Push Button LED",diff:"beginner",desc:"Control an LED using a push button switch.",code:"int led=13, btn=2;\nvoid setup() {\n  pinMode(led,OUTPUT); pinMode(btn,INPUT);\n}\nvoid loop() {\n  if(digitalRead(btn)==HIGH) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","LED","Push Button","10k\u03a9 Resistor","220\u03a9 Resistor"],icon:"\uD83D\uDD18"},
  {id:4,title:"RGB LED Controller",diff:"beginner",desc:"Control an RGB LED to produce different colors.",code:"int r=9,g=10,b=11;\nvoid setup() {\n  pinMode(r,OUTPUT); pinMode(g,OUTPUT); pinMode(b,OUTPUT);\n}\nvoid loop() {\n  analogWrite(r,255); analogWrite(g,0); analogWrite(b,0); delay(500);\n  analogWrite(r,0); analogWrite(g,255); analogWrite(b,0); delay(500);\n  analogWrite(r,0); analogWrite(g,0); analogWrite(b,255); delay(500);\n}",comps:["Arduino Uno","RGB LED","3x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF08"},
  {id:5,title:"POT Reading",diff:"beginner",desc:"Read a potentiometer value and display it on the Serial Monitor.",code:"int pot=A0;\nvoid setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(pot);\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","10k\u03a9 Potentiometer","Breadboard","Jumper Wires"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:6,title:"Light Sensor (LDR)",diff:"beginner",desc:"Measure light intensity using an LDR and display on serial.",code:"int ldr=A0;\nvoid setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(ldr);\n  Serial.print(\"Light: \"); Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","LDR (Light Dependent Resistor)","10k\u03a9 Resistor","Breadboard"],icon:"\u2600\uFE0F"},
  {id:7,title:"Temperature Alarm",diff:"beginner",desc:"Trigger an alarm when temperature exceeds a threshold using LM35.",code:"int lm35=A0, buz=8;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(buz,OUTPUT);\n}\nvoid loop() {\n  int val=analogRead(lm35);\n  float temp=(val*5.0/1023)*100;\n  if(temp>30) digitalWrite(buz,HIGH);\n  else digitalWrite(buz,LOW);\n  delay(1000);\n}",comps:["Arduino Uno","LM35 Temp Sensor","Buzzer","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:8,title:"Servo Sweep",diff:"beginner",desc:"Sweep a servo motor back and forth using Arduino.",code:"#include <Servo.h>\nServo s;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  for(int i=0;i<=180;i++){ s.write(i); delay(10); }\n  for(int i=180;i>=0;i--){ s.write(i); delay(10); }\n}",comps:["Arduino Uno","Servo Motor (SG90)","Jumper Wires"],icon:"\uD83D\uDD04"},
  {id:9,title:"Buzzer Melody",diff:"beginner",desc:"Play a melody using a piezo buzzer.",code:"int buzzer=8;\nvoid setup() { pinMode(buzzer,OUTPUT); }\nvoid loop() {\n  tone(buzzer,262); delay(500);\n  tone(buzzer,330); delay(500);\n  tone(buzzer,392); delay(500);\n  noTone(buzzer); delay(1000);\n}",comps:["Arduino Uno","Piezo Buzzer","Jumper Wires"],icon:"\uD83D\uDD14"},
  {id:10,title:"Ultrasonic Distance",diff:"beginner",desc:"Measure distance using an HC-SR04 ultrasonic sensor.",code:"int trig=9, echo=10;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(trig,OUTPUT); pinMode(echo,INPUT);\n}\nvoid loop() {\n  digitalWrite(trig,LOW); delayMicroseconds(2);\n  digitalWrite(trig,HIGH); delayMicroseconds(10); digitalWrite(trig,LOW);\n  long dur=pulseIn(echo,HIGH);\n  float dist=dur*0.034/2;\n  Serial.print(\"Distance: \"); Serial.print(dist); Serial.println(\" cm\");\n  delay(500);\n}",comps:["Arduino Uno","HC-SR04 Ultrasonic","Breadboard","Jumper Wires"],icon:"\uD83D\uDCCF"},
  {id:11,title:"7-Segment Display",diff:"beginner",desc:"Display numbers on a 7-segment display.",code:"int seg[]={2,3,4,5,6,7,8,9};\nint nums[10][8]={\n  {1,1,1,1,1,1,0,0},\n  {0,1,1,0,0,0,0,0},\n  {1,1,0,1,1,0,1,0},\n  {1,1,1,1,0,0,1,0},\n  {0,1,1,0,0,1,1,0},\n  {1,0,1,1,0,1,1,0},\n  {1,0,1,1,1,1,1,0},\n  {1,1,1,0,0,0,0,0},\n  {1,1,1,1,1,1,1,0},\n  {1,1,1,1,0,1,1,0}\n};\nvoid setup() {\n  for(int i=0;i<8;i++) pinMode(seg[i],OUTPUT);\n}\nvoid loop() {\n  for(int n=0;n<10;n++){\n    for(int i=0;i<8;i++) digitalWrite(seg[i],nums[n][i]);\n    delay(1000);\n  }\n}",comps:["Arduino Uno","7-Segment Display","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDD22"},
  {id:12,title:"LED Pattern",diff:"beginner",desc:"Create a running LED light pattern with 8 LEDs.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  for(int i=0;i<8;i++){ digitalWrite(leds[i],HIGH); delay(100); digitalWrite(leds[i],LOW); }\n  for(int i=7;i>=0;i--){ digitalWrite(leds[i],HIGH); delay(100); digitalWrite(leds[i],LOW); }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\u2728"},
  {id:13,title:"Tilt Sensor",diff:"beginner",desc:"Detect tilt using a tilt/vibration sensor.",code:"int tilt=2, led=13;\nvoid setup() {\n  pinMode(tilt,INPUT); pinMode(led,OUTPUT);\n}\nvoid loop() {\n  if(digitalRead(tilt)==HIGH) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","Tilt Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCF3"},
  {id:14,title:"Relay Control",diff:"beginner",desc:"Control a high-voltage device using a relay module.",code:"int relay=8;\nvoid setup() { pinMode(relay,OUTPUT); }\nvoid loop() {\n  digitalWrite(relay,HIGH); delay(2000);\n  digitalWrite(relay,LOW); delay(2000);\n}",comps:["Arduino Uno","5V Relay Module","Jumper Wires","AC appliance (optional)"],icon:"\uD83D\uDD0C"},
  {id:15,title:"Flex Sensor",diff:"beginner",desc:"Read a flex sensor and display its value.",code:"int flex=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(flex);\n  Serial.println(val);\n  delay(200);\n}",comps:["Arduino Uno","Flex Sensor","10k\u03a9 Resistor","Breadboard"],icon:"\uD83D\uDCCE"},
  {id:16,title:"Sound Activated LED",diff:"beginner",desc:"Turn on an LED when sound is detected using a sound sensor.",code:"int sound=A0, led=13;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(sound);\n  if(val>100) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n  delay(50);\n}",comps:["Arduino Uno","Sound Sensor Module","LED","220\u03a9 Resistor"],icon:"\uD83C\uDFA4"},
  {id:17,title:"PIR Motion Detector",diff:"beginner",desc:"Detect motion using a PIR sensor and light an LED.",code:"int pir=2, led=13;\nvoid setup() {\n  pinMode(pir,INPUT); pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(digitalRead(pir)==HIGH){\n    digitalWrite(led,HIGH);\n    Serial.println(\"Motion Detected!\");\n  } else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","PIR Sensor","LED","220\u03a9 Resistor","Breadboard"],icon:"\uD83D\uDEB6"},
  {id:18,title:"Joystick Control",diff:"beginner",desc:"Read a 2-axis joystick values.",code:"int vrx=A0, vry=A1, sw=2;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(sw,INPUT_PULLUP);\n}\nvoid loop() {\n  int x=analogRead(vrx);\n  int y=analogRead(vry);\n  int btn=digitalRead(sw);\n  Serial.print(x); Serial.print(\" \");\n  Serial.print(y); Serial.print(\" \");\n  Serial.println(btn);\n  delay(200);\n}",comps:["Arduino Uno","2-Axis Joystick","Breadboard","Jumper Wires"],icon:"\uD83C\uDFAE"},
  {id:19,title:"Thermistor Temp",diff:"beginner",desc:"Measure temperature with a thermistor.",code:"int therm=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(therm);\n  float r=10000*(1023.0/val-1);\n  float temp=1/(log(r/10000)/3975+1/298.15)-273.15;\n  Serial.print(temp); Serial.println(\" C\");\n  delay(1000);\n}",comps:["Arduino Uno","10k\u03a9 Thermistor","10k\u03a9 Resistor","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:20,title:"IR Remote Control",diff:"beginner",desc:"Receive IR signals from a remote control.",code:"#include <IRremote.h>\nint recv=11;\nIRrecv ir(recv);\ndecode_results res;\nvoid setup() {\n  Serial.begin(9600);\n  ir.enableIRIn();\n}\nvoid loop() {\n  if(ir.decode(&res)){\n    Serial.println(res.value,HEX);\n    ir.resume();\n  }\n}",comps:["Arduino Uno","IR Receiver (VS1838)","IR Remote","Breadboard"],icon:"\uD83D\uDCF1"},
  {id:21,title:"Rain Sensor",diff:"beginner",desc:"Detect rain using a rain sensor module.",code:"int rain=A0, led=13;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(led,OUTPUT);\n}\nvoid loop() {\n  int val=analogRead(rain);\n  if(val<500) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","Rain Sensor Module","Buzzer","Jumper Wires"],icon:"\uD83C\uDF27\uFE0F"},
  {id:22,title:"Gas Sensor",diff:"beginner",desc:"Detect smoke/gas using MQ-2 sensor.",code:"int gas=A0, led=13;\nvoid setup() {\n  Serial.begin(9600);\n  pinMode(led,OUTPUT);\n}\nvoid loop() {\n  int val=analogRead(gas);\n  if(val>400) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","MQ-2 Gas Sensor","Buzzer","LED","Breadboard"],icon:"\uD83D\uDCA8"},
  {id:23,title:"Soil Moisture",diff:"beginner",desc:"Measure soil moisture for a plant watering system.",code:"int soil=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(soil);\n  Serial.print(\"Moisture: \"); Serial.println(val);\n  delay(1000);\n}",comps:["Arduino Uno","Soil Moisture Sensor","Breadboard","Jumper Wires"],icon:"\uD83C\uDF31"},
  {id:24,title:"Heartbeat Sensor",diff:"beginner",desc:"Measure heart rate using a pulse sensor.",code:"int pulse=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(pulse);\n  Serial.println(val);\n  delay(10);\n}",comps:["Arduino Uno","Pulse/Heartbeat Sensor","Jumper Wires"],icon:"\u2764\uFE0F"},
  {id:25,title:"Touch Sensor",diff:"beginner",desc:"Use a capacitive touch sensor to control an LED.",code:"int touch=2, led=13;\nvoid setup() {\n  pinMode(touch,INPUT);\n  pinMode(led,OUTPUT);\n}\nvoid loop() {\n  if(digitalRead(touch)==HIGH) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","Touch Sensor Module","LED","220\u03a9 Resistor"],icon:"\uD83D\uDC46"},
  {id:26,title:"Vibration Motor",diff:"beginner",desc:"Control a vibration motor using Arduino.",code:"int vib=9;\nvoid setup() { pinMode(vib,OUTPUT); }\nvoid loop() {\n  digitalWrite(vib,HIGH); delay(1000);\n  digitalWrite(vib,LOW); delay(1000);\n}",comps:["Arduino Uno","Vibration Motor","NPN Transistor","1k\u03a9 Resistor"],icon:"\uD83D\uDCF3"},
  {id:27,title:"Laser Module",diff:"beginner",desc:"Control a laser pointer module with Arduino.",code:"int laser=8;\nvoid setup() { pinMode(laser,OUTPUT); }\nvoid loop() {\n  digitalWrite(laser,HIGH); delay(500);\n  digitalWrite(laser,LOW); delay(500);\n}",comps:["Arduino Uno","Laser Diode Module","Jumper Wires"],icon:"\uD83D\uDDA6"},
  {id:28,title:"Reed Switch",diff:"beginner",desc:"Detect magnetic field using a reed switch.",code:"int reed=2, led=13;\nvoid setup() {\n  pinMode(reed,INPUT_PULLUP); pinMode(led,OUTPUT);\n}\nvoid loop() {\n  if(digitalRead(reed)==LOW) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","Reed Switch","Magnet","LED","220\u03a9 Resistor"],icon:"\uD83E\uDDF2"},
  {id:29,title:"DC Motor Speed",diff:"beginner",desc:"Control DC motor speed using PWM and a transistor.",code:"int ena=9, in1=8, in2=7;\nvoid setup() {\n  pinMode(ena,OUTPUT); pinMode(in1,OUTPUT); pinMode(in2,OUTPUT);\n}\nvoid loop() {\n  digitalWrite(in1,HIGH); digitalWrite(in2,LOW);\n  analogWrite(ena,128); delay(2000);\n  analogWrite(ena,255); delay(2000);\n}",comps:["Arduino Uno","DC Motor","NPN Transistor","1k\u03a9 Resistor","Diode","Battery"],icon:"\u26A1"},
  {id:30,title:"Stepper Motor",diff:"beginner",desc:"Control a 28BYJ-48 stepper motor with ULN2003 driver.",code:"#include <Stepper.h>\nint steps=200;\nStepper motor(steps,8,9,10,11);\nvoid setup() { motor.setSpeed(60); }\nvoid loop() {\n  motor.step(steps); delay(1000);\n  motor.step(-steps); delay(1000);\n}",comps:["Arduino Uno","28BYJ-48 Stepper Motor","ULN2003 Driver","Jumper Wires"],icon:"\u2699\uFE0F"},
  {id:31,title:"LCD Hello World",diff:"beginner",desc:"Display text on a 16x2 LCD screen (I2C).",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nvoid setup() {\n  lcd.begin(16,2);\n  lcd.print(\"Hello, World!\");\n}\nvoid loop() {\n  lcd.setCursor(0,1);\n  lcd.print(millis()/1000);\n  lcd.print(\" sec\");\n  delay(1000);\n}",comps:["Arduino Uno","16x2 LCD I2C","Jumper Wires"],icon:"\uD83D\uDDA5\uFE0F"},
  {id:32,title:"Keypad Lock",diff:"beginner",desc:"Use a 4x4 keypad to enter a password and unlock an LED.",code:"#include <Keypad.h>\nchar keys[4][4]={ {\"123A\"},{\"456B\"},{\"789C\"},{\"*0#D\"} };\nbyte rowPins[4]={9,8,7,6};\nbyte colPins[4]={5,4,3,2};\nKeypad kp=Keypad(makeKeymap(keys),rowPins,colPins,4,4);\nint led=13;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  char key=kp.getKey();\n  if(key) Serial.println(key);\n}",comps:["Arduino Uno","4x4 Keypad","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD10"},
  {id:33,title:"LED Brightness PWM",diff:"beginner",desc:"Control LED brightness using PWM.",code:"int led=9;\nvoid setup() { pinMode(led,OUTPUT); }\nvoid loop() {\n  for(int b=0;b<=255;b++){ analogWrite(led,b); delay(10); }\n  for(int b=255;b>=0;b--){ analogWrite(led,b); delay(10); }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD06"},
  {id:34,title:"Fading LED",diff:"beginner",desc:"Gradually fade an LED in and out.",code:"int led=9;\nvoid setup() { pinMode(led,OUTPUT); }\nvoid loop() {\n  for(int b=0;b<=255;b+=5){ analogWrite(led,b); delay(30); }\n  for(int b=255;b>=0;b-=5){ analogWrite(led,b); delay(30); }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83C\uDF05"},
  {id:35,title:"Button Counter",diff:"beginner",desc:"Count button presses and display on serial.",code:"int btn=2, cnt=0;\nvoid setup() {\n  pinMode(btn,INPUT_PULLUP);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(digitalRead(btn)==LOW){ cnt++; Serial.println(cnt); delay(200); }\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor"],icon:"\uD83D\uDD22"},
  {id:36,title:"Reaction Timer",diff:"beginner",desc:"Test your reaction time with an LED and button.",code:"int btn=2, led=13, start;\nvoid setup() {\n  pinMode(btn,INPUT_PULLUP); pinMode(led,OUTPUT);\n  Serial.begin(9600);\n  Serial.println(\"Press when LED turns on!\");\n}\nvoid loop() {\n  delay(random(2000,5000));\n  digitalWrite(led,HIGH);\n  start=millis();\n  while(digitalRead(btn)==HIGH);\n  digitalWrite(led,LOW);\n  Serial.print(\"Reaction: \"); Serial.print(millis()-start); Serial.println(\" ms\");\n}",comps:["Arduino Uno","LED","Push Button","10k\u03a9 Resistor"],icon:"\u23F1\uFE0F"},
  {id:37,title:"Light-Activated LED",diff:"beginner",desc:"Turn on LED when it's dark using LDR.",code:"int ldr=A0, led=13;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(ldr);\n  if(val<500) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","LED","220\u03a9 Resistor"],icon:"\uD83C\uDF19"},
  {id:38,title:"Temperature LED",diff:"beginner",desc:"Show temperature range with different colored LEDs.",code:"int lm35=A0, led=13;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(lm35);\n  float temp=(val*5.0/1023.0)*100;\n  if(temp>25) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n  delay(1000);\n}",comps:["Arduino Uno","LM35","3x LEDs","3x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:39,title:"Digital Dice",diff:"beginner",desc:"Simulate a dice roll with 6 LEDs.",code:"int btn=2, leds[]={3,4,5,6,7};\nvoid setup() {\n  pinMode(btn,INPUT_PULLUP);\n  for(int i=0;i<5;i++) pinMode(leds[i],OUTPUT);\n  randomSeed(analogRead(0));\n}\nvoid loop() {\n  if(digitalRead(btn)==LOW){\n    int n=random(1,7);\n    for(int i=0;i<5;i++) digitalWrite(leds[i],i<n?HIGH:LOW);\n    delay(200);\n  }\n}",comps:["Arduino Uno","6x LEDs","6x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDFB2"},
  {id:40,title:"Volume Indicator",diff:"beginner",desc:"Show sound level with an LED bar graph.",code:"int mic=A0, leds[]={3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<7;i++) pinMode(leds[i],OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(mic);\n  int n=map(val,0,1023,0,7);\n  for(int i=0;i<7;i++) digitalWrite(leds[i],i<n?HIGH:LOW);\n  delay(50);\n}",comps:["Arduino Uno","Microphone Module","8x LEDs","8x 220\u03a9 Resistors"],icon:"\uD83D\uDCCA"},
  {id:41,title:"Night Lamp",diff:"beginner",desc:"Auto night lamp that turns on in darkness.",code:"int ldr=A0, led=9;\nvoid setup() {\n  pinMode(led,OUTPUT);\n}\nvoid loop() {\n  int val=analogRead(ldr);\n  int b=map(val,0,1023,0,255);\n  analogWrite(led,b);\n  delay(100);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","LED","Breadboard"],icon:"\uD83D\uDCA1"},
  {id:42,title:"Water Level Indicator",diff:"beginner",desc:"Detect water level using conductive probes.",code:"int leds[]={2,3,4,5};\nint probes=A0;\nvoid setup() {\n  for(int i=0;i<4;i++) pinMode(leds[i],OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(probes);\n  int n=map(val,0,800,0,4);\n  for(int i=0;i<4;i++) digitalWrite(leds[i],i<n?HIGH:LOW);\n  delay(200);\n}",comps:["Arduino Uno","3x Probes","3x LEDs","3x 220\u03a9 Resistors","1M\u03a9 Resistors"],icon:"\uD83D\uDCA7"},
  {id:43,title:"Button Toggle",diff:"beginner",desc:"Toggle an LED on/off with a single button press.",code:"int btn=2, led=13, state=LOW;\nvoid setup() {\n  pinMode(btn,INPUT_PULLUP); pinMode(led,OUTPUT);\n}\nvoid loop() {\n  if(digitalRead(btn)==LOW){ state=!state; digitalWrite(led,state); delay(300); }\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD18"},
  {id:44,title:"Random LED",diff:"beginner",desc:"Display random LED patterns.",code:"int leds[]={2,3,4,5,6};\nvoid setup() {\n  for(int i=0;i<5;i++) pinMode(leds[i],OUTPUT);\n  randomSeed(analogRead(0));\n}\nvoid loop() {\n  int i=random(0,5);\n  digitalWrite(leds[i],HIGH); delay(200);\n  digitalWrite(leds[i],LOW);\n}",comps:["Arduino Uno","4x LEDs","4x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF86"},
  {id:45,title:"Serial Echo",diff:"beginner",desc:"Echo back whatever you type in Serial Monitor.",code:"void setup() { Serial.begin(9600); }\nvoid loop() {\n  if(Serial.available()){\n    char c=Serial.read();\n    Serial.write(c);\n  }\n}",comps:["Arduino Uno","USB Cable"],icon:"\uD83D\uDCE8"},
  {id:46,title:"Blink Without Delay",diff:"beginner",desc:"Blink an LED without using delay().",code:"int led=13;\nlong prev=0;\nint state=LOW;\nvoid setup() {\n  pinMode(led,OUTPUT);\n}\nvoid loop() {\n  long now=millis();\n  if(now-prev>=1000){\n    prev=now;\n    state=!state;\n    digitalWrite(led,state);\n  }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\u23F0"},
  {id:47,title:"Analog Read Serial",diff:"beginner",desc:"Read analog values and plot them.",code:"void setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(A0);\n  Serial.println(val);\n  delay(100);\n}",comps:["Arduino Uno","Potentiometer","Breadboard"],icon:"\uD83D\uDCC8"},
  {id:48,title:"LED Bar Graph",diff:"beginner",desc:"Display a value on an LED bar graph.",code:"int leds[]={2,3,4,5,6,7,8,9};\nint pot=A0;\nvoid setup() {\n  for(int i=0;i<8;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  int val=analogRead(pot);\n  int n=map(val,0,1023,0,8);\n  for(int i=0;i<8;i++) digitalWrite(leds[i],i<n?HIGH:LOW);\n}",comps:["Arduino Uno","10x LEDs","10x 220\u03a9 Resistors","Potentiometer"],icon:"\uD83D\uDCCA"},
  {id:49,title:"Knight Rider LED",diff:"beginner",desc:"The famous KITT scanner effect from Knight Rider.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  for(int i=0;i<8;i++){ digitalWrite(leds[i],HIGH); delay(50); digitalWrite(leds[i],LOW); }\n  for(int i=7;i>=0;i--){ digitalWrite(leds[i],HIGH); delay(50); digitalWrite(leds[i],LOW); }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDE97"},
  {id:50,title:"Binary Counter",diff:"beginner",desc:"Count from 0 to 255 in binary using 8 LEDs.",code:"int leds[]={2,3,4,5};\nvoid setup() {\n  for(int i=0;i<4;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  for(int n=0;n<16;n++){\n    for(int i=0;i<4;i++) digitalWrite(leds[i],(n>>i)&1?HIGH:LOW);\n    delay(500);\n  }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDCBB"},
  {id:51,title:"Servo Pot Control",diff:"beginner",desc:"Control servo position with a potentiometer.",code:"#include <Servo.h>\nServo s;\nint pot=A0;\nvoid setup() {\n  s.attach(9);\n}\nvoid loop() {\n  int val=analogRead(pot);\n  int ang=map(val,0,1023,0,180);\n  s.write(ang);\n  delay(15);\n}",comps:["Arduino Uno","Servo Motor","10k\u03a9 Potentiometer","Breadboard"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:52,title:"Piano Buzzer",diff:"beginner",desc:"Play musical notes with 4 buttons and a buzzer.",code:"int buz=8;\nint notes[]={262,294,330,349,392,440,494,523};\nvoid setup() { pinMode(buz,OUTPUT); }\nvoid loop() {\n  for(int i=0;i<8;i++){ tone(buz,notes[i]); delay(500); noTone(buz); }\n}",comps:["Arduino Uno","Piezo Buzzer","4x Push Buttons","4x 10k\u03a9 Resistors"],icon:"\uD83C\uDFB9"},
  {id:53,title:"RFID Reader",diff:"beginner",desc:"Read RFID tags and display UID on Serial.",code:"#include <MFRC522.h>\n#include <SPI.h>\n#define SS_PIN 10\n#define RST_PIN 9\nMFRC522 rfid(SS_PIN,RST_PIN);\nvoid setup(){\n  Serial.begin(9600);\n  SPI.begin(); rfid.PCD_Init();\n}\nvoid loop(){\n  if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){\n    for(int i=0;i<rfid.uid.size;i++){ Serial.print(rfid.uid.uidByte[i],HEX); Serial.print(\" \"); }\n    Serial.println();\n    rfid.PICC_HaltA();\n  }\n}",comps:["Arduino Uno","MFRC522 RFID Module","RFID Tags","Jumper Wires"],icon:"\uD83C\uDFF7\uFE0F"},
  {id:54,title:"DHT11 Sensor",diff:"beginner",desc:"Read temperature and humidity with DHT11.",code:"#include <DHT.h>\n#define DHTPIN 2\n#define DHTTYPE DHT11\nDHT dht(DHTPIN,DHTTYPE);\nvoid setup(){\n  Serial.begin(9600);\n  dht.begin();\n}\nvoid loop(){\n  float h=dht.readHumidity();\n  float t=dht.readTemperature();\n  Serial.print(\"Humidity: \"); Serial.print(h); Serial.print(\"% Temp: \"); Serial.println(t);\n  delay(2000);\n}",comps:["Arduino Uno","DHT11 Sensor","Breadboard","Jumper Wires"],icon:"\uD83C\uDF21\uFE0F"},
  {id:55,title:"Hall Effect Sensor",diff:"beginner",desc:"Detect magnetic field using a Hall effect sensor.",code:"int hall=A0, led=13;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(hall);\n  if(val<500) digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n  Serial.println(val);\n  delay(200);\n}",comps:["Arduino Uno","Hall Effect Sensor (A3144)","LED","220\u03a9 Resistor"],icon:"\uD83E\uDDF2"},
  {id:56,title:"Photoresistor Nightlight",diff:"beginner",desc:"Automatic night light with photoresistor.",code:"int ldr=A0, led=9;\nvoid setup() { pinMode(led,OUTPUT); }\nvoid loop() {\n  int val=analogRead(ldr);\n  int b=map(val,0,1023,255,0);\n  analogWrite(led,b);\n  delay(100);\n}",comps:["Arduino Uno","Photoresistor","10k\u03a9 Resistor","LED","Breadboard"],icon:"\uD83C\uDF03"},
  {id:57,title:"Morse Code",diff:"beginner",desc:"Flash an LED in Morse code pattern (SOS).",code:"int led=13;\nvoid setup() { pinMode(led,OUTPUT); }\nvoid loop() {\n  digitalWrite(led,HIGH); delay(200); digitalWrite(led,LOW); delay(200);\n  digitalWrite(led,HIGH); delay(600); digitalWrite(led,LOW); delay(200);\n  digitalWrite(led,HIGH); delay(200); digitalWrite(led,LOW); delay(600);\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCE1"},
  {id:58,title:"Potentiometer Servo",diff:"beginner",desc:"Control a servo with a potentiometer.",code:"#include <Servo.h>\nServo s;\nint pot=A0;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  int val=analogRead(pot);\n  int ang=map(val,0,1023,0,180);\n  s.write(ang);\n  delay(15);\n}",comps:["Arduino Uno","Servo Motor","10k\u03a9 Potentiometer","Breadboard"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:59,title:"LED Chase Effect",diff:"beginner",desc:"Chasing LED effect like theater marquee.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  for(int i=0;i<8;i++){ digitalWrite(leds[i],HIGH); delay(80); digitalWrite(leds[i],LOW); }\n}",comps:["Arduino Uno","4x LEDs","4x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDFC3"},
  {id:60,title:"Battery Monitor",diff:"beginner",desc:"Monitor battery voltage using Arduino.",code:"int batt=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(batt);\n  float v=val*(5.0/1023.0)*2;\n  Serial.print(\"Battery: \"); Serial.print(v); Serial.println(\"V\");\n  delay(1000);\n}",comps:["Arduino Uno","2x 10k\u03a9 Resistors (divider)","Breadboard"],icon:"\uD83D\uDD0B"},
  {id:61,title:"Tone Melody",diff:"beginner",desc:"Play a melody using the tone() function.",code:"int buz=8;\nint mel[]={262,294,330,349,392,440,494,523};\nvoid setup() { pinMode(buz,OUTPUT); }\nvoid loop() {\n  for(int i=0;i<8;i++){ tone(buz,mel[i],500); delay(600); noTone(buz); }\n  delay(2000);\n}",comps:["Arduino Uno","Piezo Buzzer"],icon:"\uD83C\uDFB5"},
  {id:62,title:"Multiple Servos",diff:"beginner",desc:"Control multiple servo motors simultaneously.",code:"#include <Servo.h>\nServo s1,s2;\nvoid setup() {\n  s1.attach(9);\n  s2.attach(10);\n}\nvoid loop() {\n  for(int i=0;i<=180;i++){ s1.write(i); s2.write(180-i); delay(10); }\n  for(int i=180;i>=0;i--){ s1.write(i); s2.write(180-i); delay(10); }\n}",comps:["Arduino Uno","2x Servo Motors","Jumper Wires"],icon:"\uD83E\uDDBE"},
  {id:63,title:"Digital Thermometer",diff:"beginner",desc:"Temperature displayed on LCD using LM35.",code:"#include <Wire.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  lcd.init();\n  lcd.backlight();\n}\nvoid loop() {\n  lcd.setCursor(0,0);\n  lcd.print(\"Temp: \");\n  lcd.print(random(20,30));\n  lcd.print(\" C\");\n  delay(1000);\n}",comps:["Arduino Uno","LM35","16x2 LCD I2C","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:64,title:"Obstacle Detector",diff:"beginner",desc:"Detect obstacles using IR sensor.",code:"int trig=9, echo=10, buz=8;\nvoid setup() {\n  pinMode(trig,OUTPUT); pinMode(echo,INPUT); pinMode(buz,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  digitalWrite(trig,LOW); delayMicroseconds(2);\n  digitalWrite(trig,HIGH); delayMicroseconds(10); digitalWrite(trig,LOW);\n  long dur=pulseIn(echo,HIGH);\n  float dist=dur*0.034/2;\n  if(dist<20) digitalWrite(buz,HIGH);\n  else digitalWrite(buz,LOW);\n  delay(100);\n}",comps:["Arduino Uno","IR Obstacle Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDEA7"},
  {id:65,title:"Color Detector",diff:"beginner",desc:"Detect colors using TCS3200 sensor.",code:"#include <Wire.h>\n#define S0 4\n#define S1 5\n#define S2 6\n#define S3 7\n#define OUT 8\nvoid setup() {\n  pinMode(S0,OUTPUT); pinMode(S1,OUTPUT); pinMode(S2,OUTPUT);\n  pinMode(S3,OUTPUT); pinMode(OUT,INPUT);\n  Serial.begin(9600);\n  digitalWrite(S0,HIGH); digitalWrite(S1,LOW);\n}\nvoid loop() {\n  digitalWrite(S2,LOW); digitalWrite(S3,LOW);\n  int r=pulseIn(OUT,LOW);\n  digitalWrite(S2,HIGH); digitalWrite(S3,HIGH);\n  int g=pulseIn(OUT,LOW);\n  digitalWrite(S2,LOW); digitalWrite(S3,HIGH);\n  int b=pulseIn(OUT,LOW);\n  Serial.print(r); Serial.print(\" \"); Serial.print(g); Serial.print(\" \"); Serial.println(b);\n  delay(500);\n}",comps:["Arduino Uno","TCS3200 Color Sensor","Jumper Wires"],icon:"\uD83C\uDFA8"},
  {id:66,title:"Shock Sensor",diff:"beginner",desc:"Detect vibration/shock using a vibration sensor.",code:"int shock=2, led=13;\nvoid setup() {\n  pinMode(shock,INPUT); pinMode(led,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(digitalRead(shock)==HIGH){ digitalWrite(led,HIGH); Serial.println(\"Shock!\"); delay(50); }\n  else digitalWrite(led,LOW);\n}",comps:["Arduino Uno","Vibration/Shock Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCA5"},
  {id:67,title:"Weight Sensor",diff:"beginner",desc:"Read load cell / weight sensor with HX711.",code:"#include <HX711.h>\nHX711 scale;\nint DT=3, SCK=2;\nvoid setup() {\n  Serial.begin(9600);\n  scale.begin(DT,SCK);\n  scale.set_scale();\n  scale.tare();\n}\nvoid loop() {\n  float w=scale.get_units(10);\n  Serial.print(\"Weight: \"); Serial.print(w); Serial.println(\" g\");\n  delay(500);\n}",comps:["Arduino Uno","HX711 Amplifier","Load Cell","Breadboard"],icon:"\u2696\uFE0F"},
  {id:68,title:"Button Selector",diff:"beginner",desc:"Select different modes using a single button.",code:"int btn1=2, btn2=3, leds[]={4,5,6};\nint mode=0;\nvoid setup() {\n  pinMode(btn1,INPUT_PULLUP); pinMode(btn2,INPUT_PULLUP);\n  for(int i=0;i<3;i++) pinMode(leds[i],OUTPUT);\n}\nvoid loop() {\n  if(digitalRead(btn1)==LOW){ mode=(mode+1)%4; delay(300); }\n  if(digitalRead(btn2)==LOW){ mode=0; delay(300); }\n  for(int i=0;i<3;i++) digitalWrite(leds[i],i==mode?HIGH:LOW);\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor","LED"],icon:"\uD83C\uDFAF"},
  {id:69,title:"LED Dimmer",diff:"beginner",desc:"Dimmer switch with potentiometer.",code:"int pot=A0, led=9;\nvoid setup() { pinMode(led,OUTPUT); }\nvoid loop() {\n  int val=analogRead(pot);\n  int b=map(val,0,1023,0,255);\n  analogWrite(led,b);\n  delay(10);\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor","10k\u03a9 Pot","Breadboard"],icon:"\uD83C\uDF9A\uFE0F"},
  {id:70,title:"Tone Keyboard",diff:"beginner",desc:"Simple tone keyboard with 4 buttons.",code:"int buz=8;\nint btns[]={2,3,4,5,6,7,8};\nint notes[]={262,294,330,349,392,440,494};\nvoid setup() {\n  pinMode(buz,OUTPUT);\n  for(int i=0;i<7;i++) pinMode(btns[i],INPUT_PULLUP);\n}\nvoid loop() {\n  for(int i=0;i<7;i++){\n    if(digitalRead(btns[i])==LOW) tone(buz,notes[i]);\n    else noTone(buz);\n  }\n}",comps:["Arduino Uno","Piezo Buzzer","4x Push Buttons","4x 10k\u03a9 Resistors"],icon:"\uD83C\uDFB9"},
  {id:71,title:"Light Theremin",diff:"beginner",desc:"Control pitch with light using LDR.",code:"int ldr=A0, buz=8;\nvoid setup() { pinMode(buz,OUTPUT); }\nvoid loop() {\n  int val=analogRead(ldr);\n  int f=map(val,0,1023,100,2000);\n  tone(buz,f);\n  delay(50);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","Piezo Buzzer"],icon:"\uD83D\uDC7B"},
  {id:72,title:"Festive LED Pattern",diff:"beginner",desc:"Festive blinking LED pattern (Christmas).",code:"#include <Adafruit_NeoPixel.h>\n#define PIN 6\n#define NUMPIXELS 16\nAdafruit_NeoPixel pixels(NUMPIXELS,PIN,NEO_GRB+NEO_KHZ800);\nvoid setup() { pixels.begin(); }\nvoid loop() {\n  for(int i=0;i<NUMPIXELS;i++){ pixels.setPixelColor(i,pixels.Color(255,0,0)); pixels.show(); delay(50); }\n  for(int i=0;i<NUMPIXELS;i++){ pixels.setPixelColor(i,pixels.Color(0,255,0)); pixels.show(); delay(50); }\n  for(int i=0;i<NUMPIXELS;i++){ pixels.setPixelColor(i,pixels.Color(0,0,255)); pixels.show(); delay(50); }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF84"},
  // --- PRO (36 projects) ---
  {id:73,title:"Smart Home System",diff:"pro",desc:"Full smart home automation with sensors and relays.",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(7,8,9,10,11,12);\nint ldr=A0, lm35=A1, pir=2, rel=4;\nvoid setup() {\n  pinMode(pir,INPUT); pinMode(rel,OUTPUT);\n  lcd.begin(16,2);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int light=analogRead(ldr);\n  int temp=analogRead(lm35);\n  float t=temp*5.0/1023.0*100;\n  lcd.setCursor(0,0);\n  lcd.print(\"L:\"); lcd.print(light); lcd.print(\" T:\"); lcd.print(t);\n  if(digitalRead(pir)==HIGH){ digitalWrite(rel,HIGH); lcd.setCursor(0,1); lcd.print(\"Motion!\"); }\n  else digitalWrite(rel,LOW);\n  delay(500);\n}",comps:["Arduino Uno","PIR Sensor","MQ-2 Gas Sensor","Relay Module","Buzzer","ESP8266"],icon:"\uD83C\uDFE0"},
  {id:74,title:"Weather Station",diff:"pro",desc:"Complete weather station with DHT22, BMP180.",code:"#include <DHT.h>\n#include <LiquidCrystal_I2C.h>\n#define DHTPIN 2\n#define DHTTYPE DHT22\nDHT dht(DHTPIN,DHTTYPE);\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin();\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  float h=dht.readHumidity();\n  float t=dht.readTemperature();\n  lcd.setCursor(0,0); lcd.print(\"Temp: \"); lcd.print(t); lcd.print(\" C\");\n  lcd.setCursor(0,1); lcd.print(\"Hum: \"); lcd.print(h); lcd.print(\" %\");\n  delay(2000);\n}",comps:["Arduino Uno","DHT22","BMP180 Barometric","Rain Gauge","Anemometer","SD Card"],icon:"\uD83C\uDF24\uFE0F"},
  {id:75,title:"IoT Plant Watering",diff:"pro",desc:"Automated plant watering system with IoT monitoring.",code:"#include <DHT.h>\n#define DHTPIN 2\n#define DHTTYPE DHT11\nDHT dht(DHTPIN,DHTTYPE);\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nint soil=A0, pump=9;\nvoid setup() {\n  pinMode(pump,OUTPUT);\n  Serial.begin(9600);\n  dht.begin();\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  int m=analogRead(soil);\n  float h=dht.readHumidity();\n  lcd.setCursor(0,0); lcd.print(\"Soil: \"); lcd.print(m);\n  lcd.setCursor(0,1); lcd.print(\"Hum: \"); lcd.print(h);\n  if(m<400) digitalWrite(pump,HIGH);\n  else digitalWrite(pump,LOW);\n  delay(1000);\n}",comps:["Arduino Uno","Soil Moisture Sensor","Water Pump","Relay Module","ESP8266","HC-05"],icon:"\uD83C\uDF31"},
  {id:76,title:"GPS Tracker",diff:"pro",desc:"Real-time GPS tracking with data logging.",code:"#include <TinyGPS++.h>\n#include <SoftwareSerial.h>\nTinyGPSPlus gps;\nSoftwareSerial ss(3,2);\nvoid setup() {\n  Serial.begin(9600);\n  ss.begin(9600);\n}\nvoid loop() {\n  while(ss.available()>0) gps.encode(ss.read());\n  if(gps.location.isUpdated()){\n    Serial.print(\"Lat: \"); Serial.println(gps.location.lat(),6);\n    Serial.print(\"Lng: \"); Serial.println(gps.location.lng(),6);\n  }\n}",comps:["Arduino Uno","NEO-6M GPS Module","SD Card Module","OLED Display"],icon:"\uD83D\uDCCD"},
  {id:77,title:"Bluetooth Robot Car",diff:"pro",desc:"Smartphone-controlled robot car via Bluetooth.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nint ena=5, in1=6, in2=7, enb=8, in3=9, in4=10;\nvoid setup() {\n  pinMode(ena,OUTPUT); pinMode(in1,OUTPUT); pinMode(in2,OUTPUT);\n  pinMode(enb,OUTPUT); pinMode(in3,OUTPUT); pinMode(in4,OUTPUT);\n  bt.begin(9600);\n}\nvoid loop() {\n  if(bt.available()){\n    char c=bt.read();\n    if(c=='F'){ digitalWrite(in1,HIGH); digitalWrite(in2,LOW); digitalWrite(in3,HIGH); digitalWrite(in4,LOW); }\n    else if(c=='B'){ digitalWrite(in1,LOW); digitalWrite(in2,HIGH); digitalWrite(in3,LOW); digitalWrite(in4,HIGH); }\n    else if(c=='L'){ digitalWrite(in1,LOW); digitalWrite(in2,HIGH); digitalWrite(in3,HIGH); digitalWrite(in4,LOW); }\n    else if(c=='R'){ digitalWrite(in1,HIGH); digitalWrite(in2,LOW); digitalWrite(in3,LOW); digitalWrite(in4,HIGH); }\n    else if(c=='S'){ digitalWrite(in1,LOW); digitalWrite(in2,LOW); digitalWrite(in3,LOW); digitalWrite(in4,LOW); }\n  }\n}",comps:["Arduino Uno","L298N Motor Driver","2x DC Motors","HC-05 Bluetooth","Battery","Chassis"],icon:"\uD83E\uDD16"},
  {id:78,title:"RFID Door Lock",diff:"pro",desc:"Secure door lock with RFID authentication.",code:"#include <MFRC522.h>\n#include <SPI.h>\n#define SS_PIN 10\n#define RST_PIN 9\nMFRC522 rfid(SS_PIN,RST_PIN);\nint rel=4;\nbyte uid[]={0xDE,0xAD,0xBE,0xEF};\nvoid setup() {\n  Serial.begin(9600);\n  SPI.begin(); rfid.PCD_Init();\n  pinMode(rel,OUTPUT);\n}\nvoid loop() {\n  if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){\n    bool match=true;\n    for(int i=0;i<rfid.uid.size;i++){ if(rfid.uid.uidByte[i]!=uid[i]) match=false; }\n    if(match){ digitalWrite(rel,HIGH); delay(3000); digitalWrite(rel,LOW); }\n    rfid.PICC_HaltA();\n  }\n}",comps:["Arduino Uno","MFRC522 RFID","Solenoid Lock","Relay","LCD 16x2","Keypad"],icon:"\uD83D\uDD12"},
  {id:79,title:"Drone Flight Controller",diff:"pro",desc:"Basic quadcopter flight controller with MPU6050.",code:"#include <Servo.h>\n#include <Wire.h>\n#define MOTOR1 9\n#define MOTOR2 10\nServo m1,m2;\nint thr=A0, yaw=A1;\nvoid setup() {\n  m1.attach(MOTOR1);\n  m2.attach(MOTOR2);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int t=analogRead(thr);\n  int y=analogRead(yaw);\n  int base=map(t,0,1023,1000,2000);\n  int diff=map(y,0,1023,-200,200);\n  m1.writeMicroseconds(base+diff);\n  m2.writeMicroseconds(base-diff);\n  delay(20);\n}",comps:["Arduino Nano","MPU6050 Gyro","4x Brushless Motors","4x ESCs","LiPo Battery","Frame"],icon:"\uD83D\uDE81"},
  {id:80,title:"Voice Controlled Home",diff:"pro",desc:"Control home appliances with voice commands.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nint rels[]={4,5,6,7};\nvoid setup() {\n  for(int i=0;i<4;i++) pinMode(rels[i],OUTPUT);\n  bt.begin(9600);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(bt.available()){\n    char c=bt.read();\n    if(c>='1' && c<='4') digitalWrite(rels[c-'1'],!digitalRead(rels[c-'1']));\n  }\n}",comps:["Arduino Uno","HC-05 Bluetooth","3x Relay Modules","BT Voice Control App"],icon:"\uD83C\uDF99\uFE0F"},
  {id:81,title:"DIY Oscilloscope",diff:"pro",desc:"Build a simple oscilloscope using Arduino and Processing.",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nint in=A0;\nvoid setup() {\n  Serial.begin(115200);\n  lcd.begin(16,2);\n}\nvoid loop() {\n  for(int i=0;i<128;i++){\n    int val=analogRead(in);\n    Serial.write(map(val,0,1023,0,255));\n    delayMicroseconds(100);\n  }\n  lcd.setCursor(0,0); lcd.print(\"Freq: \"); lcd.print(\"N/A\");\n}",comps:["Arduino Uno","OLED Display","Rotary Encoder","Jumper Wires","Processing IDE"],icon:"\uD83D\uDCCA"},
  {id:82,title:"Fingerprint Lock",diff:"pro",desc:"Biometric fingerprint door lock system.",code:"#include <Adafruit_Fingerprint.h>\n#include <SoftwareSerial.h>\nSoftwareSerial mySerial(2,3);\nAdafruit_Fingerprint finger(&mySerial);\nint rel=4;\nvoid setup() {\n  Serial.begin(9600);\n  finger.begin(57600);\n  pinMode(rel,OUTPUT);\n  if(finger.verifyPassword()) Serial.println(\"Found FP sensor!\");\n}\nvoid loop() {\n  int id=finger.getImage();\n  if(id==FINGERPRINT_OK){\n    id=finger.image2Tz();\n    id=finger.fingerFastSearch();\n    if(id==FINGERPRINT_OK){ digitalWrite(rel,HIGH); delay(2000); digitalWrite(rel,LOW); }\n  }\n}",comps:["Arduino Uno","Fingerprint Sensor (R305)","Solenoid Lock","Relay","LCD","Keypad"],icon:"\uD83D\uDD90\uFE0F"},
  {id:83,title:"Line Follower Bot",diff:"pro",desc:"Autonomous line-following robot with PID control.",code:"int s1=2, s2=3, s3=4;\nint ena=5, in1=6, in2=7, enb=8, in3=9, in4=10;\nvoid setup() {\n  pinMode(s1,INPUT); pinMode(s2,INPUT); pinMode(s3,INPUT);\n  pinMode(ena,OUTPUT); pinMode(in1,OUTPUT); pinMode(in2,OUTPUT);\n  pinMode(enb,OUTPUT); pinMode(in3,OUTPUT); pinMode(in4,OUTPUT);\n}\nvoid loop() {\n  int L=digitalRead(s1), C=digitalRead(s2), R=digitalRead(s3);\n  if(L==LOW && C==HIGH && R==LOW){ digitalWrite(in1,HIGH); digitalWrite(in2,LOW); digitalWrite(in3,HIGH); digitalWrite(in4,LOW); }\n  else if(L==LOW && C==LOW && R==HIGH){ digitalWrite(in1,LOW); digitalWrite(in2,HIGH); digitalWrite(in3,HIGH); digitalWrite(in4,LOW); }\n  else if(L==HIGH && C==LOW && R==LOW){ digitalWrite(in1,HIGH); digitalWrite(in2,LOW); digitalWrite(in3,LOW); digitalWrite(in4,HIGH); }\n  else { digitalWrite(in1,LOW); digitalWrite(in2,LOW); digitalWrite(in3,LOW); digitalWrite(in4,LOW); }\n}",comps:["Arduino Uno","5x IR Sensors","L298N Motor Driver","2x DC Motors","Robot Chassis","Battery"],icon:"\u2796"},
  {id:84,title:"Solar Charger Monitor",diff:"pro",desc:"Monitor solar panel voltage, current, and charge.",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nint sol=A0, batt=A1;\nvoid setup() {\n  Serial.begin(9600);\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  int s=analogRead(sol);\n  int b=analogRead(batt);\n  float sv=s*5.0/1023.0;\n  float bv=b*5.0/1023.0*2;\n  lcd.setCursor(0,0); lcd.print(\"Solar: \"); lcd.print(sv); lcd.print(\"V\");\n  lcd.setCursor(0,1); lcd.print(\"Batt: \"); lcd.print(bv); lcd.print(\"V\");\n  delay(1000);\n}",comps:["Arduino Uno","ACS712 Current Sensor","Voltage Divider","LCD 16x2","Solar Panel","Battery"],icon:"\u2600\uFE0F"},
  {id:85,title:"BLE Beacon Scanner",diff:"pro",desc:"Scan for Bluetooth Low Energy devices using ESP32.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nvoid setup() {\n  Serial.begin(9600);\n  bt.begin(9600);\n}\nvoid loop() {\n  if(bt.available()) Serial.write(bt.read());\n  if(Serial.available()) bt.write(Serial.read());\n}",comps:["ESP32","BLE Compatible Device","USB Cable"],icon:"\uD83D\uDCF6"},
  {id:86,title:"Radar System",diff:"pro",desc:"Build a radar using ultrasonic sensor and servo.",code:"#include <Servo.h>\nServo s;\nint trig=9, echo=10;\nvoid setup() {\n  Serial.begin(9600);\n  s.attach(8);\n  pinMode(trig,OUTPUT); pinMode(echo,INPUT);\n}\nvoid loop() {\n  for(int ang=0;ang<=180;ang+=2){\n    s.write(ang);\n    digitalWrite(trig,LOW); delayMicroseconds(2);\n    digitalWrite(trig,HIGH); delayMicroseconds(10); digitalWrite(trig,LOW);\n    long dur=pulseIn(echo,HIGH);\n    float dist=dur*0.034/2;\n    Serial.print(ang); Serial.print(\",\"); Serial.println(dist);\n    delay(50);\n  }\n}",comps:["Arduino Uno","HC-SR04 Ultrasonic","Servo Motor","Processing IDE","Breadboard"],icon:"\uD83D\uDCE1"},
  {id:87,title:"MIDI Controller",diff:"pro",desc:"Build a MIDI controller with buttons and pots.",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nint pots[]={A0,A1,A2,A3,A4};\nvoid setup() {\n  Serial.begin(31250);\n  lcd.begin(16,2);\n  lcd.print(\"MIDI Ctrl\");\n}\nvoid loop() {\n  for(int i=0;i<5;i++){\n    int val=analogRead(pots[i]);\n    int midi=map(val,0,1023,0,127);\n    Serial.write(176+i); Serial.write(7); Serial.write(midi);\n    lcd.setCursor(0,1); lcd.print(\"Ch\"); lcd.print(i+1); lcd.print(\":\"); lcd.print(midi);\n    delay(50);\n  }\n}",comps:["Arduino Uno","4x Potentiometers","4x Push Buttons","MIDI Jack","Breadboard"],icon:"\uD83C\uDFB9"},
  {id:88,title:"CAN Bus Reader",diff:"pro",desc:"Read and display CAN bus data from a vehicle.",code:"#include <mcp_can.h>\n#include <SPI.h>\nMCP_CAN CAN(10);\nvoid setup() {\n  Serial.begin(115200);\n  if(CAN.begin(MCP_ANY,CAN_500KBPS,MCP_8MHZ)==CAN_OK) Serial.println(\"CAN Ready!\");\n  CAN.setMode(MCP_LISTENONLY);\n}\nvoid loop() {\n  if(CAN_MSGAVAIL==CAN.checkReceive()){\n    long id;\n    byte len;\n    byte buf[8];\n    CAN.readMsgBuf(&id,&len,buf);\n    Serial.print(id,HEX); Serial.print(\": \");\n    for(int i=0;i<len;i++){ Serial.print(buf[i],HEX); Serial.print(\" \"); }\n    Serial.println();\n  }\n}",comps:["Arduino Uno","MCP2515 CAN Module","CAN Transceiver","OBD-II Cable"],icon:"\uD83D\uDE97"},
  {id:89,title:"Function Generator",diff:"pro",desc:"Generate sine, square, and triangle waves.",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nint out=9, mode=0, freq=100;\nvoid setup() {\n  pinMode(out,OUTPUT);\n  lcd.begin(16,2);\n}\nvoid loop() {\n  analogWrite(out,128);\n  lcd.setCursor(0,0); lcd.print(\"Freq: \"); lcd.print(freq);\n  delay(1);\n}",comps:["Arduino Uno","Potentiometer","Crystal Oscillator","Op-Amp Circuit","Breadboard"],icon:"\u3030\uFE0F"},
  {id:90,title:"LIDAR Lite Sensor",diff:"pro",desc:"Distance measurement using LIDAR-Lite v3.",code:"#include <Wire.h>\nvoid setup() {\n  Wire.begin();\n  Serial.begin(9600);\n}\nvoid loop() {\n  Wire.beginTransmission(0x62);\n  Wire.write(0x00);\n  Wire.endTransmission();\n  Wire.requestFrom(0x62,2);\n  if(Wire.available()>=2){\n    int d=Wire.read()<<8|Wire.read();\n    Serial.print(\"Distance: \"); Serial.print(d); Serial.println(\" cm\");\n  }\n  delay(100);\n}",comps:["Arduino Uno","LIDAR-Lite v3","I2C Connection","Mounting"],icon:"\uD83D\uDDA6"},
  {id:91,title:"GSM SMS Alert",diff:"pro",desc:"Send SMS alerts using GSM module.",code:"#include <SoftwareSerial.h>\nSoftwareSerial gsm(2,3);\nint pir=4;\nvoid setup() {\n  pinMode(pir,INPUT);\n  Serial.begin(9600);\n  gsm.begin(9600);\n  delay(10000);\n  gsm.println(\"AT+CMGF=1\");\n}\nvoid loop() {\n  if(digitalRead(pir)==HIGH){\n    gsm.println(\"AT+CMGS=\"+1234567890\"\");\n    delay(1000);\n    gsm.print(\"Motion Detected!\");\n    gsm.write(26);\n    delay(5000);\n  }\n}",comps:["Arduino Uno","SIM800L GSM Module","SIM Card","Antenna","Power Supply"],icon:"\uD83D\uDCF1"},
  {id:92,title:"RTC Clock",diff:"pro",desc:"Real-time clock with alarm and temperature display.",code:"#include <Wire.h>\n#include <RTClib.h>\nRTC_DS3231 rtc;\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  Serial.begin(9600);\n  if(!rtc.begin()) Serial.println(\"RTC failed!\");\n  if(rtc.lostPower()) rtc.adjust(DateTime(F(__DATE__),F(__TIME__)));\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  DateTime now=rtc.now();\n  lcd.setCursor(0,0); lcd.print(\"Date: \");\n  lcd.print(now.day()); lcd.print(\"/\"); lcd.print(now.month()); lcd.print(\"/\"); lcd.print(now.year());\n  lcd.setCursor(0,1); lcd.print(\"Time: \");\n  lcd.print(now.hour()); lcd.print(\":\"); lcd.print(now.minute()); lcd.print(\":\"); lcd.print(now.second());\n  delay(1000);\n}",comps:["Arduino Uno","DS3231 RTC","16x2 LCD I2C","Buzzer","Breadboard"],icon:"\uD83D\uDD52"},
  {id:93,title:"ECG Monitor",diff:"pro",desc:"Measure heart electrical activity using AD8232.",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nint ecg=A0;\nvoid setup() {\n  Serial.begin(115200);\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  int val=analogRead(ecg);\n  Serial.println(val);\n  lcd.setCursor(0,0); lcd.print(\"ECG: \"); lcd.print(val);\n  delay(5);\n}",comps:["Arduino Uno","AD8232 ECG Module","ECG Electrodes","OLED Display","Jumper Wires"],icon:"\uD83D\uDC93"},
  {id:94,title:"Spectrum Analyzer",diff:"pro",desc:"Audio spectrum analyzer with MSGEQ7.",code:"#include <LiquidCrystal.h>\nLiquidCrystal lcd(12,11,5,4,3,2);\nint mic=A0;\nvoid setup() {\n  lcd.begin(16,2);\n}\nvoid loop() {\n  int peak=0;\n  for(int i=0;i<100;i++){\n    int val=analogRead(mic);\n    if(val>peak) peak=val;\n  }\n  int bars=map(peak,0,1023,0,16);\n  lcd.setCursor(0,0);\n  for(int i=0;i<bars;i++) lcd.write(255);\n  for(int i=bars;i<16;i++) lcd.print(\" \");\n  delay(30);\n}",comps:["Arduino Uno","MSGEQ7 Spectrum","Audio Jack","LED Matrix","Breadboard"],icon:"\uD83D\uDCCA"},
  {id:95,title:"RF Remote Switch",diff:"pro",desc:"Wireless remote control using 433MHz RF modules.",code:"#include <RCSwitch.h>\nRCSwitch rf=RCSwitch();\nint rel=4;\nvoid setup() {\n  rf.enableReceive(0);\n  pinMode(rel,OUTPUT);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(rf.available()){\n    int val=rf.getReceivedValue();\n    if(val!=0){ Serial.println(val); digitalWrite(rel,!digitalRead(rel)); }\n    rf.resetAvailable();\n  }\n}",comps:["Arduino Uno","433MHz RF Receiver","433MHz RF Transmitter","Relay Module","Remote"],icon:"\uD83D\uDCFB"},
  {id:96,title:"Digital Scale",diff:"pro",desc:"Precision digital scale with HX711 and load cell.",code:"#include <HX711.h>\nHX711 scale;\nint DT=3, SCK=2;\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  Serial.begin(9600);\n  scale.begin(DT,SCK);\n  scale.set_scale(2280.f);\n  scale.tare();\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  float w=scale.get_units(10);\n  lcd.setCursor(0,0); lcd.print(\"Weight: \"); lcd.print(w); lcd.print(\" g\");\n  Serial.print(\"Weight: \"); Serial.print(w); Serial.println(\" g\");\n  delay(500);\n}",comps:["Arduino Uno","HX711 Amplifier","5kg Load Cell","LCD 16x2 I2C","Breadboard"],icon:"\u2696\uFE0F"},
  {id:97,title:"Ultrasonic Glasses",diff:"pro",desc:"Wearable obstacle detection for the visually impaired.",code:"#include <Servo.h>\nServo sv;\nint trig=6, echo=7, vib=9;\nvoid setup() {\n  pinMode(trig,OUTPUT); pinMode(echo,INPUT); pinMode(vib,OUTPUT);\n  sv.attach(8);\n  Serial.begin(9600);\n}\nvoid loop() {\n  int dist;\n  for(int ang=0;ang<=180;ang+=30){\n    sv.write(ang);\n    digitalWrite(trig,LOW); delayMicroseconds(2);\n    digitalWrite(trig,HIGH); delayMicroseconds(10); digitalWrite(trig,LOW);\n    long dur=pulseIn(echo,HIGH);\n    dist=dur*0.034/2;\n    if(dist<50) digitalWrite(vib,HIGH);\n    else digitalWrite(vib,LOW);\n    delay(200);\n  }\n  delay(50);\n}",comps:["Arduino Nano","HC-SR04","Vibration Motor","Piezo Buzzer","Glasses Frame","Battery"],icon:"\uD83D\uDCD3"},
  {id:98,title:"GPS Speedometer",diff:"pro",desc:"GPS-based speedometer for bicycles/vehicles.",code:"#include <TinyGPS++.h>\n#include <SoftwareSerial.h>\n#include <LiquidCrystal_I2C.h>\nTinyGPSPlus gps;\nSoftwareSerial ss(3,2);\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  Serial.begin(9600);\n  ss.begin(9600);\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  while(ss.available()>0) gps.encode(ss.read());\n  if(gps.location.isUpdated()){\n    lcd.setCursor(0,0); lcd.print(\"Speed: \"); lcd.print(gps.speed.kmph()); lcd.print(\" km/h\");\n    lcd.setCursor(0,1); lcd.print(\"Sat: \"); lcd.print(gps.satellites.value());\n  }\n}",comps:["Arduino Uno","NEO-6M GPS","OLED Display","Push Button","Battery"],icon:"\uD83C\uDFCE\uFE0F"},
  {id:99,title:"ESP32 Security Cam",diff:"pro",desc:"ESP32-CAM based security camera with motion detection.",code:"#include <WiFi.h>\n#include <ESP32CAM.h>\nconst char* ssid=\"your_SSID\";\nconst char* pass=\"your_PASS\";\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED){ delay(500); Serial.print(\".\"); }\n  Serial.println(\"Connected!\");\n}\nvoid loop() {\n  delay(5000);\n}",comps:["ESP32-CAM","OV2640 Camera","FTDI Programmer","5V Power Supply"],icon:"\uD83D\uDCF7"},
  {id:100,title:"Smart Mirror",diff:"pro",desc:"Interactive smart mirror with time, weather, IoT.",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  lcd.init(); lcd.backlight();\n  lcd.setCursor(0,0); lcd.print(\"Smart Mirror\");\n}\nvoid loop() {\n  lcd.setCursor(0,1);\n  lcd.print(\"Time: \");\n  lcd.print(millis()/1000);\n  delay(1000);\n}",comps:["ESP32","Two-way Mirror","LCD Monitor","RTC Module","DHT22","Frame"],icon:"\uD83E\uDDDE"},
  {id:101,title:"BLE Soil Sensor",diff:"pro",desc:"Wireless soil monitoring with BLE.",code:"#include <Bluefruit.h>\nint soil=A0, pump=9;\nvoid setup() {\n  pinMode(pump,OUTPUT);\n  Bluefruit.begin();\n  Bluefruit.setName(\"SoilSensor\");\n  Bluefruit.Periph.setConnectCallback(conn_cb);\n  Bluefruit.Advertising.addService(0x180A);\n  Bluefruit.Advertising.start();\n}\nvoid loop() {\n  int m=analogRead(soil);\n  Serial.print(\"Moisture: \"); Serial.println(m);\n  if(m<400) digitalWrite(pump,HIGH);\n  else digitalWrite(pump,LOW);\n  delay(5000);\n}\nvoid conn_cb(uint16_t conn){ Bluefruit.disconnect(conn); }",comps:["ESP32","Soil Moisture Sensor","Battery","3D Printed Case"],icon:"\uD83C\uDF3F"},
  {id:102,title:"PID Temperature Control",diff:"pro",desc:"Precision temperature control with PID algorithm.",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nint heater=9, lm35=A0;\ndouble set=50, kp=2, ki=5, kd=1;\ndouble integral=0, prev=0;\nunsigned long last=0;\nvoid setup() {\n  pinMode(heater,OUTPUT);\n  lcd.init(); lcd.backlight();\n  Serial.begin(9600);\n}\nvoid loop() {\n  unsigned long now=millis();\n  double dt=(now-last)/1000.0;\n  int val=analogRead(lm35);\n  double temp=val*5.0/1023.0*100;\n  double err=set-temp;\n  integral+=err*dt;\n  double deriv=(temp-prev)/dt;\n  double out=kp*err+ki*integral+kd*deriv;\n  out=constrain(out,0,255);\n  analogWrite(heater,out);\n  lcd.setCursor(0,0); lcd.print(\"Set: \"); lcd.print(set);\n  lcd.setCursor(0,1); lcd.print(\"Temp: \"); lcd.print(temp);\n  Serial.print(temp); Serial.print(\",\"); Serial.println(out);\n  prev=temp; last=now;\n  delay(100);\n}",comps:["Arduino Uno","Thermocouple","Solid State Relay","Heater","K-Type ADC"],icon:"\uD83C\uDF21\uFE0F"},
  {id:103,title:"Web Server LED",diff:"pro",desc:"Control LED from a web browser using ESP8266.",code:"#include <ESP8266WiFi.h>\nconst char* ssid=\"your_SSID\";\nconst char* pass=\"your_PASS\";\nWiFiServer server(80);\nint led=2;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  digitalWrite(led,LOW);\n  Serial.begin(115200);\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED){ delay(500); Serial.print(\".\"); }\n  Serial.println(WiFi.localIP());\n  server.begin();\n}\nvoid loop() {\n  WiFiClient client=server.available();\n  if(client){\n    String req=\"\";\n    while(client.connected()){ if(client.available()){ char c=client.read(); req+=c; if(c=='\n') break; } }\n    if(req.indexOf(\"ON\")>0){ digitalWrite(led,HIGH); }\n    if(req.indexOf(\"OFF\")>0){ digitalWrite(led,LOW); }\n    client.println(\"HTTP/1.1 200 OK\");\n    client.println(\"Content-Type: text/html\");\n    client.println();\n    client.print(\"<a href=\"/ON\">ON</a> <a href=\"/OFF\">OFF</a>\");\n    client.println();\n    delay(1);\n    client.stop();\n  }\n}",comps:["ESP8266 (NodeMCU)","LED","220\u03a9 Resistor","Breadboard"],icon:"\uD83C\uDF10"},
  {id:104,title:"MQTT IoT Dashboard",diff:"pro",desc:"IoT dashboard using MQTT protocol with sensors.",code:"#include <ESP8266WiFi.h>\n#include <PubSubClient.h>\nconst char* ssid=\"your_SSID\";\nconst char* pass=\"your_PASS\";\nconst char* mqtt=\"broker.hivemq.com\";\nWiFiClient esp;\nPubSubClient client(esp);\nint led=2;\nvoid setup() {\n  pinMode(led,OUTPUT);\n  Serial.begin(115200);\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED){ delay(500); Serial.print(\".\"); }\n  client.setServer(mqtt,1883);\n  client.setCallback(cb);\n  client.connect(\"ESP8266\");\n  client.subscribe(\"led/ctrl\");\n}\nvoid loop() {\n  if(!client.connected()) client.connect(\"ESP8266\");\n  client.loop();\n}\nvoid cb(char* topic,byte* payload,unsigned int len){\n  if((char)payload[0]=='1') digitalWrite(led,HIGH);\n  else digitalWrite(led,LOW);\n}",comps:["ESP8266","DHT22","PIR Sensor","Relay","MQTT Broker","Node-RED"],icon:"\uD83D\uDCCA"},
  {id:105,title:"NeoPixel LED Strip",diff:"pro",desc:"Addressable LED strip with animations.",code:"#include <Adafruit_NeoPixel.h>\n#define PIN 6\n#define NUMPIXELS 30\nAdafruit_NeoPixel pixels(NUMPIXELS,PIN,NEO_GRB+NEO_KHZ800);\nvoid setup() { pixels.begin(); }\nvoid loop() {\n  for(int i=0;i<NUMPIXELS;i++){ pixels.setPixelColor(i,pixels.Color(255,0,0)); pixels.show(); delay(30); }\n  for(int i=NUMPIXELS-1;i>=0;i--){ pixels.setPixelColor(i,pixels.Color(0,255,0)); pixels.show(); delay(30); }\n}",comps:["Arduino Uno","NeoPixel Strip (WS2812B)","5V Power Supply","Capacitor"],icon:"\u2728"},
  {id:106,title:"Pulse Oximeter",diff:"pro",desc:"Measure blood oxygen and heart rate with MAX30100.",code:"#include <Wire.h>\n#include <MAX30105.h>\n#include <spo2_algorithm.h>\nMAX30105 sensor;\nvoid setup() {\n  Serial.begin(115200);\n  if(!sensor.begin(Wire,I2C_SPEED_FAST)) Serial.println(\"MAX30105 not found!\");\n  sensor.setup();\n  sensor.setPulseAmplitudeRed(0x1F);\n  sensor.setPulseAmplitudeIR(0x1F);\n}\nvoid loop() {\n  uint32_t ir=sensor.getIR();\n  uint32_t red=sensor.getRed();\n  Serial.print(\"IR: \"); Serial.print(ir);\n  Serial.print(\" Red: \"); Serial.println(red);\n  delay(100);\n}",comps:["Arduino Nano","MAX30100/MAX30102","OLED Display","Jumper Wires"],icon:"\uD83E\uDE78"},
  {id:107,title:"Crypto Price Ticker",diff:"pro",desc:"Display live crypto prices on OLED.",code:"#include <ESP8266WiFi.h>\n#include <ArduinoJson.h>\n#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nconst char* ssid=\"your_SSID\";\nconst char* pass=\"your_PASS\";\nconst char* host=\"api.coingecko.com\";\nvoid setup() {\n  Serial.begin(115200);\n  lcd.init(); lcd.backlight();\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED){ delay(500); Serial.print(\".\"); }\n}\nvoid loop() {\n  WiFiClient client;\n  if(client.connect(host,80)){\n    client.println(\"GET /api/v3/simple/price?ids=bitcoin&vs_currencies=usd HTTP/1.1\");\n    client.print(\"Host: \"); client.println(host);\n    client.println(\"Connection: close\");\n    client.println();\n    delay(1000);\n    String res=\"\";\n    while(client.available()){ res+=client.readString(); }\n    int idx=res.lastIndexOf(\"{\");\n    DynamicJsonDocument doc(256);\n    deserializeJson(doc,res.substring(idx));\n    float price=doc[\"bitcoin\"][\"usd\"];\n    lcd.setCursor(0,0); lcd.print(\"BTC: $\"); lcd.print(price);\n    client.stop();\n  }\n  delay(60000);\n}",comps:["ESP32","0.96\\\" OLED SSD1306","WiFi","Jumper Wires"],icon:"\uD83D\uDCB0"},
  {id:108,title:"AI Voice Assistant",diff:"pro",desc:"Arduino voice assistant with speech recognition.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nint rels[]={4,5,6,7};\nvoid setup() {\n  for(int i=0;i<4;i++) pinMode(rels[i],OUTPUT);\n  bt.begin(9600);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(bt.available()){\n    String cmd=bt.readString();\n    cmd.trim();\n    if(cmd==\"light on\") digitalWrite(rels[0],HIGH);\n    else if(cmd==\"light off\") digitalWrite(rels[0],LOW);\n    else if(cmd==\"fan on\") digitalWrite(rels[1],HIGH);\n    else if(cmd==\"fan off\") digitalWrite(rels[1],LOW);\n    else Serial.println(\"Unknown command\");\n  }\n}",comps:["Arduino Uno","HC-05 Bluetooth","Relay Module","Google Assistant/IFTTT","Smartphone"],icon:"\uD83C\uDFA4"}
];

// ======== LEARN DATA ========
const learnData = {
  python: [
    {title:"Variables & Data Types",content:"Python has dynamic typing. Common types: int, float, str, list, tuple, dict, set.\n\n```python\nname = \"Abhiraj\"\nage = 25\npi = 3.14\nskills = [\"Arduino\", \"Python\", \"Java\"]\nprint(f\"{name} is {age} years old\")\n```"},
    {title:"Control Flow",content:"Python uses indentation for code blocks.\n\n```python\nfor i in range(10):\n    if i % 2 == 0:\n        print(f\"{i} is even\")\n    else:\n        print(f\"{i} is odd\")\n\n# While loop\ncount = 0\nwhile count < 5:\n    print(count)\n    count += 1\n```"},
    {title:"Functions",content:"Define reusable code blocks with def.\n\n```python\ndef greet(name):\n    return f\"Hello {name}!\"\n\ndef add(a, b):\n    return a + b\n\n# Lambda\nsquare = lambda x: x**2\n```"},
    {title:"Lists & Comprehension",content:"Powerful list operations.\n\n```python\nnums = [1,2,3,4,5]\nsquares = [n**2 for n in nums]\nevens = [n for n in nums if n%2==0]\n\n# Slicing\nprint(nums[1:3])  # [2,3]\nprint(nums[::-1]) # reversed\n```"},
    {title:"File I/O",content:"Read and write files easily.\n\n```python\n# Writing\nwith open('data.txt','w') as f:\n    f.write('Hello Arduino!')\n\n# Reading\nwith open('data.txt','r') as f:\n    data = f.read()\n    print(data)\n```"},
    {title:"OOP Basics",content:"Classes and objects in Python.\n\n```python\nclass Sensor:\n    def __init__(self, pin, name):\n        self.pin = pin\n        self.name = name\n    \n    def read(self):\n        return analogRead(self.pin)\n    \n    def __str__(self):\n        return f\"{self.name} on pin {self.pin}\"\n```"},
    {title:"Libraries & Pip",content:"Install and use external libraries.\n\n```bash\npip install pyserial\npip install flask\npip install numpy\n```\n\n```python\nimport serial\nser = serial.Serial('COM3', 9600)\ndata = ser.readline()\n```"},
    {title:"Error Handling",content:"Try-except blocks for robust code.\n\n```python\ntry:\n    val = int(input(\"Enter number: \"))\n    result = 100 / val\nexcept ValueError:\n    print(\"Invalid number!\")\nexcept ZeroDivisionError:\n    print(\"Cannot divide by zero!\")\nelse:\n    print(f\"Result: {result}\")\nfinally:\n    print(\"Done\")\n```"}
  ],
  java: [
    {title:"Hello World",content:"Basic Java program structure.\n\n```java\npublic class Main {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, Abhiraj!\");\n    }\n}\n```"},
    {title:"Variables & Types",content:"Java is statically typed.\n\n```java\nint age = 25;\ndouble pi = 3.14;\nString name = \"Abhiraj\";\nboolean isCool = true;\nint[] nums = {1, 2, 3};\n\n// Type casting\ndouble d = (double) age;\n```"},
    {title:"Control Flow",content:"if-else, switch, and loops.\n\n```java\nfor(int i = 0; i < 10; i++) {\n    if(i % 2 == 0)\n        System.out.println(i + \" even\");\n    else\n        System.out.println(i + \" odd\");\n}\n\nswitch(day) {\n    case 1: System.out.println(\"Monday\"); break;\n    default: System.out.println(\"Other\");\n}\n```"},
    {title:"OOP - Classes",content:"Object-Oriented Programming in Java.\n\n```java\npublic class Arduino {\n    private String model;\n    private int pin;\n    \n    public Arduino(String model) {\n        this.model = model;\n    }\n    \n    public void setup() {\n        System.out.println(model + \" ready!\");\n    }\n    \n    // Getters and setters\n    public String getModel() { return model; }\n}\n```"},
    {title:"Inheritance",content:"Extend classes with inheritance.\n\n```java\nclass Sensor {\n    int read() { return 0; }\n    void calibrate() { /* base */ }\n}\n\nclass TempSensor extends Sensor {\n    @Override\n    int read() { \n        // Read temperature\n        return 25; \n    }\n}\n```"},
    {title:"Interfaces",content:"Define contracts with interfaces.\n\n```java\ninterface Connectable {\n    void connect();\n    void disconnect();\n}\n\nclass WiFi implements Connectable {\n    public void connect() {\n        System.out.println(\"Connecting...\");\n    }\n    public void disconnect() {\n        System.out.println(\"Disconnecting...\");\n    }\n}\n```"},
    {title:"Collections",content:"ArrayList, HashMap, and more.\n\n```java\nimport java.util.*;\n\nArrayList<String> projects = new ArrayList<>();\nprojects.add(\"LED Blink\");\nprojects.add(\"Traffic Light\");\n\nHashMap<String, Integer> scores = new HashMap<>();\nscores.put(\"Arduino\", 100);\n\n// For-each loop\nfor(String p : projects)\n    System.out.println(p);\n```"},
    {title:"Exception Handling",content:"Try-catch-finally in Java.\n\n```java\ntry {\n    int[] arr = new int[5];\n    arr[10] = 25;  // This will throw\n} catch(ArrayIndexOutOfBoundsException e) {\n    System.out.println(\"Index out of bounds!\");\n} catch(Exception e) {\n    System.out.println(\"General error\");\n} finally {\n    System.out.println(\"Always runs\");\n}\n```"}
  ],
  css: [
    {title:"Selectors",content:"CSS selectors target HTML elements.\n\n```css\n/* By tag */\ndiv { color: red; }\n\n/* By class */\n.card { background: #fff; }\n\n/* By id */\n#header { font-size: 24px; }\n\n/* Combinator */\n.container > .item { margin: 10px; }\n\n/* Attribute */\ninput[type=\"text\"] { border: 1px solid; }\n```"},
    {title:"Flexbox",content:"Modern one-dimensional layout.\n\n```css\n.container {\n    display: flex;\n    justify-content: center;\n    align-items: center;\n    flex-wrap: wrap;\n    gap: 20px;\n}\n\n.item { flex: 1 1 200px; }\n\n/* Alignment */\n.center { \n    display: flex;\n    justify-content: center;\n    align-items: center;\n    min-height: 100vh;\n}\n```"},
    {title:"Grid Layout",content:"Two-dimensional layout system.\n\n```css\n.grid {\n    display: grid;\n    grid-template-columns: repeat(3, 1fr);\n    gap: 16px;\n    padding: 20px;\n}\n\n.item {\n    grid-column: span 2;\n    grid-row: 1 / 3;\n}\n\n@media (max-width: 768px) {\n    .grid {\n        grid-template-columns: 1fr;\n    }\n}\n```"},
    {title:"Animations",content:"Keyframe animations and transitions.\n\n```css\n@keyframes pulse {\n    0% { transform: scale(1); }\n    50% { transform: scale(1.05); }\n    100% { transform: scale(1); }\n}\n\n.card {\n    animation: pulse 2s infinite ease;\n    transition: all 0.3s ease;\n}\n\n.card:hover {\n    transform: translateY(-5px);\n    box-shadow: 0 8px 32px rgba(0,0,0,0.2);\n}\n```"},
    {title:"Responsive Design",content:"Media queries and responsive units.\n\n```css\n/* Mobile first */\n.container { padding: 16px; }\n\n@media (min-width: 768px) {\n    .container { padding: 32px; }\n}\n\n@media (prefers-color-scheme: dark) {\n    body { background: #111; color: #fff; }\n}\n\n/* Responsive units */\nh1 { font-size: clamp(1.5rem, 5vw, 3rem); }\n.box { width: min(90%, 1200px); }\n```"},
    {title:"Variables & Theming",content:"CSS custom properties (variables).\n\n```css\n:root {\n    --primary: #00d4ff;\n    --bg: #0a0a1a;\n    --text: #e0e0ff;\n    --radius: 12px;\n    --shadow: 0 4px 20px rgba(0,0,0,0.3);\n}\n\n.light {\n    --bg: #ffffff;\n    --text: #1a1a2e;\n}\n\nbody {\n    background: var(--bg);\n    color: var(--text);\n}\n\n.card {\n    border-radius: var(--radius);\n    box-shadow: var(--shadow);\n}\n```"},
    {title:"Pseudo-Classes",content:"Style elements based on state.\n\n```css\nbutton:hover { opacity: 0.8; }\nbutton:active { transform: scale(0.95); }\ninput:focus { border-color: var(--primary); }\nli:first-child { font-weight: bold; }\nli:last-child { border: none; }\nli:nth-child(odd) { background: #f0f0f0; }\np:empty { display: none; }\na:visited { color: purple; }\n```"},
    {title:"Gradients & Effects",content:"Modern visual effects.\n\n```css\n.btn {\n    background: linear-gradient(135deg, #00d4ff, #7c3aed);\n    box-shadow: 0 4px 20px rgba(0,212,255,0.3);\n    border: none;\n    border-radius: 12px;\n    padding: 12px 24px;\n    color: white;\n}\n\n.glass {\n    background: rgba(255,255,255,0.1);\n    backdrop-filter: blur(10px);\n    border: 1px solid rgba(255,255,255,0.1);\n}\n```"}
  ]
};

// ======== APP STATE ========
let currentFilter = 'all';

// ======== VIEW NAVIGATION ========
function showView(view){
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  const el=document.getElementById('view-'+view);
  if(el) el.classList.add('active');
  document.querySelectorAll('.sidebar nav a').forEach(a=>a.classList.remove('bg-primary-container','text-on-primary-container','sidebar-active'));
  const navMap={home:0,aistudio:1,dashboard:2,learn:3,guides:4,text2image:5,text2video:6};
  const items=document.querySelectorAll('.sidebar nav a');
  if(items[navMap[view]]) items[navMap[view]].classList.add('bg-primary-container','text-on-primary-container','sidebar-active');
}

function showGuideTab(tab,btn){
  document.querySelectorAll('#view-guides .guide-container').forEach(g=>g.style.display='none');
  document.getElementById(tab+'Guide').style.display='flex';
  document.querySelectorAll('#view-guides .filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
}

// ======== PROJECTS ========
function renderProjects(filter){
  filter=filter||currentFilter;
  const grid=document.getElementById('projectGrid');
  let list=filter==='all'?projects:projects.filter(p=>p.diff===filter);
  grid.innerHTML=list.map(p=>`
    <div class="project-card" onclick="openProject(${p.id})">
      <div class="project-preview">
        <span class="icon-bg">${p.icon||'�s�'}</span>
        <span class="badge ${p.diff==='beginner'?'badge-beginner':'badge-pro'}">${p.diff==='beginner'?'dYOY Beginner':'dY"� Pro'}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">
          <span>${p.diff==='beginner'?'Beginner':'Advanced'}</span>
          <span>${p.comps.length} components</span>
        </div>
      </div>
    </div>
  `).join('');
}
function renderTrending(){
  const list=document.getElementById('trendingList');
  list.innerHTML=projects.slice(0,6).map(p=>`
    <div class="bg-surface-container p-3 rounded-xl border border-outline-variant/10 cursor-pointer hover:bg-surface transition-colors" onclick="openProject(${p.id})">
      <p class="font-label-md text-label-md text-on-surface">${p.icon||'📦'} ${p.title}</p>
      <p class="text-[12px] text-on-surface-variant mt-1">${p.desc}</p>
    </div>
  `).join('');
}
function filterProjects(filter,btn){
  currentFilter=filter;
  document.querySelectorAll('.filter-btn').forEach(b=>b.classList.remove('active'));
  if(btn) btn.classList.add('active');
  renderProjects(filter);
}
function searchProjects(val){
  const q=val.toLowerCase().trim();
  let list=q?projects.filter(p=>p.title.toLowerCase().includes(q)||p.desc.toLowerCase().includes(q)):projects;
  const grid=document.getElementById('projectGrid');
  grid.innerHTML=list.map(p=>`
    <div class="project-card" onclick="openProject(${p.id})">
      <div class="project-preview">
        <span class="icon-bg">${p.icon||'�s�'}</span>
        <span class="badge ${p.diff==='beginner'?'badge-beginner':'badge-pro'}">${p.diff==='beginner'?'dYOY Beginner':'dY"� Pro'}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="project-tags">
          <span>${p.diff==='beginner'?'Beginner':'Advanced'}</span>
          <span>${p.comps.length} components</span>
        </div>
      </div>
    </div>
  `).join('');
}

// ======== PROJECT MODAL ========
let currentProject=null;
function openProject(id){
  currentProject=projects.find(p=>p.id===id);
  if(!currentProject) return;
  document.getElementById('modalTitle').textContent=currentProject.icon+' '+currentProject.title;
  const diff=document.getElementById('modalDifficulty');
  diff.textContent=currentProject.diff==='beginner'?'dYOY Beginner':'dY"� Pro';
  diff.style.background=currentProject.diff==='beginner'?'var(--success)':'var(--accent2)';
  diff.style.color='#000';
  document.getElementById('modalMeta').textContent=currentProject.desc;
  document.getElementById('modalCode').textContent=currentProject.code;
  const compsDiv=document.getElementById('modalComponents');
  compsDiv.innerHTML='<h4>dY" Components Needed</h4><ul>'+currentProject.comps.map(c=>`<li>${c}</li>`).join('')+'</ul>';
  document.getElementById('projectModal').classList.add('show');
}
function closeModal(){
  document.getElementById('projectModal').classList.remove('show');
}
function copyCode(){
  const code=document.getElementById('modalCode').textContent;
  navigator.clipboard.writeText(code).then(()=>{
    const btn=document.querySelector('.code-block .copy-btn');
    btn.textContent='�o. Copied!';
    setTimeout(()=>btn.textContent='dY"< Copy',2000);
  }).catch(()=>{
    const textarea=document.createElement('textarea');
    textarea.value=code; document.body.appendChild(textarea);
    textarea.select(); document.execCommand('copy'); textarea.remove();
  });
}
document.getElementById('projectModal').addEventListener('click',function(e){
  if(e.target===this) closeModal();
});

// ======== TEXT TO IMAGE ========
function generateImage(){
  const prompt=document.getElementById('t2iPrompt').value.trim();
  if(!prompt){ alert('Please enter a description'); return; }
  const style=document.getElementById('t2iStyle').value;
  const canvas=document.getElementById('t2iCanvas');
  const ctx=canvas.getContext('2d');
  const w=canvas.width, h=canvas.height;

  // Create a unique image based on prompt text + style
  const seed=hashCode(prompt);
  const rng=seededRandom(seed);

  // Clear
  ctx.fillStyle='#0a0a1a';
  ctx.fillRect(0,0,w,h);

  // Generate based on style
  if(style==='artistic') drawArtistic(ctx,w,h,rng,prompt);
  else if(style==='neon') drawNeon(ctx,w,h,rng,prompt);
  else if(style==='sketch') drawSketch(ctx,w,h,rng,prompt);
  else if(style==='pixel') drawPixel(ctx,w,h,rng,prompt);
  else drawAbstract(ctx,w,h,rng,prompt);
}
function drawArtistic(ctx,w,h,rng,prompt){
  // Gradient sky
  const grad=ctx.createLinearGradient(0,0,0,h);
  grad.addColorStop(0,'#1a0533'); grad.addColorStop(0.5,'#2d1b69'); grad.addColorStop(1,'#0a0a1a');
  ctx.fillStyle=grad; ctx.fillRect(0,0,w,h);
  // Mountains
  ctx.fillStyle='#1a1a3e';
  ctx.beginPath(); ctx.moveTo(0,h);
  for(let x=0;x<=w;x+=20){ ctx.lineTo(x,h-80-rng()*120); }
  ctx.lineTo(w,h); ctx.closePath(); ctx.fill();
  // Sun
  const gx=ctx.createRadialGradient(300,80,10,300,80,60);
  gx.addColorStop(0,'rgba(255,200,50,1)'); gx.addColorStop(1,'rgba(255,100,0,0)');
  ctx.fillStyle=gx; ctx.beginPath(); ctx.arc(300+rng()*100,80+rng()*40,60,0,Math.PI*2); ctx.fill();
  // Stars
  for(let i=0;i<60;i++){
    ctx.fillStyle=`rgba(255,255,255,${rng()*0.8+0.2})`;
    ctx.beginPath(); ctx.arc(rng()*w,rng()*h*0.6,1+rng()*2,0,Math.PI*2); ctx.fill();
  }
}
function drawNeon(ctx,w,h,rng,prompt){
  ctx.fillStyle='#0a0a1a'; ctx.fillRect(0,0,w,h);
  const colors=['#ff6b9d','#00d4ff','#7c3aed','#00e676','#ffab00'];
  for(let i=0;i<20;i++){
    const c=colors[Math.floor(rng()*colors.length)];
    ctx.shadowColor=c; ctx.shadowBlur=20+rng()*30;
    ctx.strokeStyle=c; ctx.lineWidth=2+rng()*3;
    ctx.beginPath();
    const cx=rng()*w, cy=rng()*h;
    for(let a=0;a<Math.PI*2;a+=0.1){
      const r=30+rng()*80;
      ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);
    }
    ctx.stroke();
  }
  ctx.shadowBlur=0;
}
function drawSketch(ctx,w,h,rng,prompt){
  ctx.fillStyle='#f5f0e8'; ctx.fillRect(0,0,w,h);
  ctx.strokeStyle='#1a1a2e'; ctx.lineWidth=1;
  for(let i=0;i<200;i++){
    ctx.beginPath();
    let x=rng()*w, y=rng()*h;
    ctx.moveTo(x,y);
    for(let j=0;j<5;j++){ x+=rng()*40-20; y+=rng()*40-20; ctx.lineTo(x,y); }
    ctx.stroke();
  }
}
function drawPixel(ctx,w,h,rng,prompt){
  const size=16;
  ctx.fillStyle='#0a0a1a'; ctx.fillRect(0,0,w,h);
  for(let x=0;x<w;x+=size){
    for(let y=0;y<h;y+=size){
      const bright=Math.floor(rng()*200+55);
      ctx.fillStyle=`rgb(${Math.floor(rng()*bright)},${Math.floor(rng()*bright*0.5)},${Math.floor(rng()*255)})`;
      ctx.fillRect(x,y,size-1,size-1);
    }
  }
}
function drawAbstract(ctx,w,h,rng,prompt){
  for(let i=0;i<50;i++){
    ctx.fillStyle=`hsla(${rng()*360},70%,60%,0.3)`;
    ctx.beginPath();
    ctx.arc(rng()*w,rng()*h,10+rng()*60,0,Math.PI*2);
    ctx.fill();
  }
}
function hashCode(str){
  let hash=0;
  for(let i=0;i<str.length;i++){ const c=str.charCodeAt(i); hash=((hash<<5)-hash)+c; hash|=0; }
  return Math.abs(hash);
}
function seededRandom(seed){
  let s=seed%2147483647;
  if(s<=0) s+=2147483646;
  return function(){ s=s*16807%2147483647; return(s-1)/2147483646; };
}
function downloadCanvas(id,name){
  const canvas=document.getElementById(id);
  const link=document.createElement('a');
  link.download=name+'.png'; link.href=canvas.toDataURL('image/png'); link.click();
}

// ======== TEXT TO VIDEO ========
let videoAnimId=null, videoPlaying=false;
function generateVideo(){
  const prompt=document.getElementById('t2vPrompt').value.trim();
  if(!prompt){ alert('Please enter a description'); return; }
  const style=document.getElementById('t2vStyle').value;
  if(videoAnimId){ cancelAnimationFrame(videoAnimId); videoAnimId=null; }
  videoPlaying=true;
  document.getElementById('videoPlayBtn').textContent='�?, Pause';
  const canvas=document.getElementById('t2vCanvas');
  const ctx=canvas.getContext('2d');
  const w=canvas.width, h=canvas.height;
  let time=0;
  const seed=hashCode(prompt);
  const rng=seededRandom(seed);
  const particles=[];
  for(let i=0;i<100;i++) particles.push({x:rng()*w,y:rng()*h,vx:rng()*2-1,vy:rng()*2-1,size:2+rng()*4,hue:rng()*360});

  function animate(){
    if(!videoPlaying) return;
    time++;
    ctx.fillStyle='rgba(10,10,26,0.15)'; ctx.fillRect(0,0,w,h);
    if(style==='particles'){
      for(let p of particles){
        p.x+=p.vx; p.y+=p.vy;
        if(p.x<0||p.x>w)p.vx*=-1; if(p.y<0||p.y>h)p.vy*=-1;
        ctx.fillStyle=`hsla(${(p.hue+time)%360},80%,60%,0.8)`;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size+Math.sin(time*0.05+p.hue)*2,0,Math.PI*2); ctx.fill();
      }
    } else if(style==='waves'){
      ctx.strokeStyle=`hsl(${time%360},80%,60%)`; ctx.lineWidth=2;
      ctx.beginPath();
      for(let x=0;x<=w;x+=5){
        const y=h/2+Math.sin(x*0.02+time*0.05)*80+Math.sin(x*0.01+time*0.03)*40;
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.stroke();
      ctx.strokeStyle=`hsl(${(time+120)%360},80%,60%)`; ctx.lineWidth=2;
      ctx.beginPath();
      for(let x=0;x<=w;x+=5){
        const y=h/2+Math.cos(x*0.02+time*0.04)*60+Math.sin(x*0.015+time*0.02)*30;
        x===0?ctx.moveTo(x,y):ctx.lineTo(x,y);
      }
      ctx.stroke();
    } else if(style==='spiral'){
      ctx.translate(w/2,h/2);
      for(let i=0;i<50;i++){
        const a=i*0.3+time*0.02;
        const r=i*3+10;
        ctx.fillStyle=`hsl(${(i*20+time)%360},80%,60%)`;
        ctx.beginPath(); ctx.arc(Math.cos(a)*r,Math.sin(a)*r,4,0,Math.PI*2); ctx.fill();
      }
      ctx.setTransform(1,0,0,1,0,0);
    } else if(style==='bounce'){
      for(let p of particles.slice(0,15)){
        p.y+=p.vy; p.x+=p.vx;
        if(p.y>h-10){p.y=h-10;p.vy*=-0.9}
        if(p.y<10)p.vy*=-1;
        if(p.x<0||p.x>w)p.vx*=-1;
        p.vy+=0.3;
        ctx.fillStyle=`hsl(${(p.hue+time)%360},80%,60%)`;
        ctx.shadowColor=`hsl(${(p.hue+time)%360},80%,60%)`;
        ctx.shadowBlur=15;
        ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill();
      }
      ctx.shadowBlur=0;
    } else if(style==='fireworks'){
      for(let i=0;i<5;i++){
        const x=rng()*w, y=rng()*h*0.5;
        for(let j=0;j<20;j++){
          const a=rng()*Math.PI*2, sp=1+rng()*3;
          ctx.fillStyle=`hsla(${rng()*360},90%,60%,${0.5-rng()*0.3})`;
          ctx.beginPath(); ctx.arc(x+Math.cos(a+time*0.02)*sp*20,y+Math.sin(a+time*0.02)*sp*20,2,0,Math.PI*2); ctx.fill();
        }
      }
    }
    videoAnimId=requestAnimationFrame(animate);
  }
  animate();
}
function toggleVideoPlay(){
  if(videoPlaying){ videoPlaying=false; document.getElementById('videoPlayBtn').textContent='�- Play'; }
  else{ videoPlaying=true; document.getElementById('videoPlayBtn').textContent='�?, Pause'; generateVideo(); }
}
function downloadCanvasVideo(){
  downloadCanvas('t2vCanvas','video-frame');
}
// Stop video on page hide
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&videoAnimId){ cancelAnimationFrame(videoAnimId); videoAnimId=null; }
});

// ======== GUIDES ========
const guideData={
  t2i:[
    {title:"✨ DALL-E 3 (OpenAI)",content:`<p><strong>Best for:</strong> Realistic and creative images from detailed prompts</p>
    <ul>
      <li>Visit <strong>chat.openai.com</strong> with a ChatGPT Plus subscription ($20/month)</li>
      <li>Type "Generate an image of..." followed by your description</li>
      <li>DALL-E 3 excels at following complex, detailed prompts</li>
      <li>Can generate 1024x1024, 1024x1792, or 1792x1024 images</li>
      <li>Supports inpainting (editing specific parts of an image)</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Be very specific about style, lighting, composition, and mood in your prompt.</div>`},
    {title:"✨ Midjourney",content:`<p><strong>Best for:</strong> Artistic, stylized, and aesthetic images</p>
    <ul>
      <li>Access via <strong>Discord</strong> (discord.gg/midjourney)</li>
      <li>Use <strong>/imagine prompt:</strong> command in any Midjourney channel</li>
      <li>Plans start at $10/month for ~200 generations</li>
      <li>Known for stunning visual style, concept art, and character design</li>
      <li>Supports parameters like <strong>--ar 16:9</strong> (aspect ratio), <strong>--v 6</strong> (version), <strong>--s 250</strong> (stylize)</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Add keywords like "cinematic lighting, 4K, octane render, trending on ArtStation" for better results.</div>`},
    {title:"✨ Stable Diffusion (Free / Open Source)",content:`<p><strong>Best for:</strong> Free, customizable, runs locally on your PC</p>
    <ul>
      <li>Download from <strong>stability.ai</strong> or use <strong>Automatic1111 Web UI</strong></li>
      <li>Use online for free at <strong>huggingface.co/spaces/stabilityai/stable-diffusion</strong></li>
      <li>Can run completely offline on a GPU with 8GB+ VRAM</li>
      <li>Thousands of community-made models (anime, photorealism, pixel art, etc.)</li>
      <li>ControlNet allows fine control over pose, depth, and edges</li>
    </ul>
    <div class="code-snip"># Run Stable Diffusion locally (requires Python + GPU)
    git clone https://github.com/AUTOMATIC1111/stable-diffusion-webui
    cd stable-diffusion-webui
    ./webui.bat  # Windows</div>`},
    {title:"✨ Leonardo AI",content:`<p><strong>Best for:</strong> Free tier with daily credits, game assets</p>
    <ul>
      <li>Visit <strong>leonardo.ai</strong> and sign up for free</li>
      <li>Get 150 free credits daily (resets every 24 hours)</li>
      <li>Excellent for game assets, character designs, and UI mockups</li>
      <li>Includes AI Canvas (inpainting/outpainting editor)</li>
      <li>Pre-trained models like "Leonardo Diffusion XL" and "Cinematic"</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use "Prompt Magic" toggle for significantly better results with simple prompts.</div>`},
    {title:"✨ Adobe Firefly",content:`<p><strong>Best for:</strong> Commercial use, integration with Adobe Creative Cloud</p>
    <ul>
      <li>Visit <strong>firefly.adobe.com</strong> (free tier available)</li>
      <li>Safely designed for commercial use (trained on Adobe Stock)</li>
      <li>Generative Fill in Photoshop �?" select an area and describe what to fill</li>
      <li>Text effects, color generation, 3D-to-image capabilities</li>
      <li>Integrates with Photoshop, Illustrator, and Express</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use Generative Fill in Photoshop to extend images or remove objects seamlessly.</div>`},
    {title:"dY'� ChatGPT (Free & Plus)",content:`<p><strong>Best for:</strong> Free access to DALL-E 3 via conversational interface</p>
    <ul>
      <li>Visit <strong>chat.openai.com</strong> �?" Free tier includes limited DALL-E 3 generations</li>
      <li>ChatGPT Plus ($20/month) offers unlimited image generation, priority speed</li>
      <li>Simply ask: "Generate an image of..." or "Create a picture of..."</li>
      <li>ChatGPT can refine images iteratively �?" ask for changes in follow-up messages</li>
      <li>Supports image editing: "Replace the background with a beach" or "Make it night time"</li>
      <li>Also available on mobile: official ChatGPT iOS/Android app with image generation</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Upload a reference image and ask ChatGPT to "create a new image in this style" for consistent branding.</div>`}
  ],
  t2v:[
    {title:"dYZ� Runway Gen-3",content:`<p><strong>Best for:</strong> High-quality, realistic AI video generation</p>
    <ul>
      <li>Visit <strong>runwayml.com</strong> and sign up (free trial available)</li>
      <li>Gen-3 Alpha produces stunning 10-second videos from text prompts</li>
      <li>Supports Text-to-Video, Image-to-Video, and Video-to-Video</li>
      <li>Advanced controls: motion brush, camera movement, keyframes</li>
      <li>Pricing: $15/month for Standard, $35/month for Pro</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Start with an image as reference for more consistent character appearance across scenes.</div>`},
    {title:"dYZ� Pika Labs (Pika.art)",content:`<p><strong>Best for:</strong> Easy to use, great for social media content</p>
    <ul>
      <li>Visit <strong>pika.art</strong> and join their Discord or use the web app</li>
      <li>Type <strong>/create prompt:</strong> with your video description</li>
      <li>Free tier includes limited daily generations</li>
      <li>Supports Image-to-Video (upload a photo and animate it)</li>
      <li>Parameters: <strong>-motion 1-5</strong> (movement intensity), <strong>-gs</strong> (guidance scale)</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use "animate your drawings" feature to bring sketches and doodles to life.</div>`},
    {title:"dYZ� Kaiber.ai",content:`<p><strong>Best for:</strong> Music videos and artistic animation</p>
    <ul>
      <li>Visit <strong>kaiber.ai</strong></li>
      <li>Upload images or use text prompts to generate animations</li>
      <li>Popular with musicians for creating AI music videos</li>
      <li>Supports style transfer, video transformation, and flipbook animation</li>
      <li>Plans start at $10/month</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Upload album art or character art and use "Style Transfer" to animate it in a specific visual style.</div>`},
    {title:"dYZ� Synthesia.io",content:`<p><strong>Best for:</strong> AI avatars and talking head videos</p>
    <ul>
      <li>Visit <strong>synthesia.io</strong> (business-focused, starts at $30/month)</li>
      <li>Choose from 140+ AI avatars or create a custom one</li>
      <li>Type your script and the avatar speaks it naturally</li>
      <li>Supports 120+ languages and accents</li>
      <li>Great for training videos, marketing content, and presentations</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Upload your own photos to create a custom digital avatar that looks like you.</div>`},
    {title:"dYZ� CapCut (Free)",content:`<p><strong>Best for:</strong> Free AI video features, TikTok/Reels editing</p>
    <ul>
      <li>Download <strong>CapCut</strong> (free, by ByteDance �?" same company as TikTok)</li>
      <li>Built-in AI text-to-video generator</li>
      <li>Auto-captions, text-to-speech with many voices</li>
      <li>AI video upscaling and motion tracking</li>
      <li>Available on desktop and mobile</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use "Auto Cut" to let AI find the best moments in your raw footage automatically.</div>`},
    {title:"dYZ� Adobe Firefly Video",content:`<p><strong>Best for:</strong> Professional video creation with generative AI</p>
    <ul>
      <li>Visit <strong>firefly.adobe.com</strong> and select "Video" from generative AI tools</li>
      <li>Adobe's GenAI video model creates footage from text descriptions</li>
      <li>Seamlessly integrates with <strong>Premiere Pro</strong> and <strong>After Effects</strong></li>
      <li>Supports text-to-video, image-to-video, and video extension</li>
      <li>Commercially safe �?" trained on licensed Adobe Stock content</li>
      <li>Free tier includes limited generations; premium via Creative Cloud subscription</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use Firefly in Premiere Pro's "Generative Extend" to add frames to any clip naturally.</div>`}
  ],
  website:[
    {title:"1. Choose Your Tech Stack",content:`<p>To build a website, you need to pick the right technologies:</p>
    <ul>
      <li><strong>HTML</strong> - Structure of your pages</li>
      <li><strong>CSS</strong> - Styling, layout, animations</li>
      <li><strong>JavaScript</strong> - Interactivity and logic</li>
      <li><strong>Frontend Framework</strong> (optional): React, Vue, or Svelte</li>
      <li><strong>Hosting</strong>: Netlify, Vercel, GitHub Pages, or a custom server</li>
    </ul>
    <div class="tip">dY'� <strong>Tip:</strong> Start with vanilla HTML/CSS/JS before jumping into frameworks. This website was built with just those three!</div>`},
    {title:"2. Setup Your Development Environment",content:`<p>Tools you'll need:</p>
    <ul>
      <li><strong>Code Editor:</strong> VS Code (free, most popular)</li>
      <li><strong>Browser:</strong> Chrome or Firefox (with DevTools)</li>
      <li><strong>Git:</strong> For version control</li>
      <li><strong>Node.js:</strong> For running JavaScript locally (optional)</li>
    </ul>
    <div class="code-snip">Recommended VS Code extensions: Live Server, Prettier, ESLint</div>`},
    {title:"3. Build Your First HTML Page",content:`<p>Every website starts with an HTML file:</p>
    <div class="code-snip">&lt;!DOCTYPE html&gt;
&lt;html lang="en"&gt;
&lt;head&gt;
  &lt;meta charset="UTF-8"&gt;
  &lt;meta name="viewport" content="width=device-width, initial-scale=1.0"&gt;
  &lt;title&gt;My Website&lt;/title&gt;
  &lt;link rel="stylesheet" href="style.css"&gt;
&lt;/head&gt;
&lt;body&gt;
  &lt;h1&gt;Hello, World!&lt;/h1&gt;
  &lt;script src="app.js"&gt;&lt;/script&gt;
&lt;/body&gt;
&lt;/html&gt;</div>
    <p>Save as <strong>index.html</strong> and open in your browser. That's your first website!</p>`},
    {title:"4. Style with CSS",content:`<p>Create a <strong>style.css</strong> file:</p>
    <div class="code-snip">* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  font-family: 'Segoe UI', sans-serif;
  background: #0a0a1a;
  color: #e0e0ff;
  min-height: 100vh;
}
h1 { text-align: center; margin-top: 2rem; }
.container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }</div>
    <p>Use CSS Grid or Flexbox for layout, custom properties for theming, and media queries for responsiveness.</p>`},
    {title:"5. Add Interactivity with JavaScript",content:`<p>Create an <strong>app.js</strong> file:</p>
    <div class="code-snip">// DOM manipulation
document.querySelector('h1').textContent = 'Welcome!';

// Event handling
document.querySelector('button')?.addEventListener('click', () => {
  alert('Button clicked!');
});

// Fetch API
fetch('https://api.example.com/data')
  .then(r => r.json())
  .then(data => console.log(data));</div>
    <p>JavaScript runs in the browser and can manipulate HTML, handle events, fetch data, and more.</p>`},
    {title:"6. Make it Responsive",content:`<p>Use media queries to make your site work on all devices:</p>
    <div class="code-snip">/* Mobile first */
.grid { display: grid; grid-template-columns: 1fr; gap: 16px; }

@media (min-width: 768px) {
  .grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .grid { grid-template-columns: repeat(3, 1fr); }
}</div>
    <div class="tip">dY'� Always design mobile-first, then add breakpoints for larger screens.</div>`},
    {title:"7. Deploy Your Website",content:`<p>Free hosting options:</p>
    <ul>
      <li><strong>GitHub Pages</strong> - Free, push your code to a GitHub repo</li>
      <li><strong>Netlify</strong> - Drag & drop deployment, free tier</li>
      <li><strong>Vercel</strong> - Great for frontend frameworks</li>
      <li><strong>Firebase Hosting</strong> - Google's hosting solution</li>
    </ul>
    <div class="code-snip"># Deploy to GitHub Pages:
git init
git add .
git commit -m "first commit"
git remote add origin https://github.com/yourname/yourrepo.git
git push -u origin main</div>
    <p>Then enable GitHub Pages in your repo Settings &rarr; Pages.</p>`},
    {title:"8. Learn Advanced Topics",content:`<p>Once comfortable with basics, explore:</p>
    <ul>
      <li><strong>React / Next.js</strong> - Modern frontend frameworks</li>
      <li><strong>Tailwind CSS</strong> - Utility-first CSS framework</li>
      <li><strong>Node.js + Express</strong> - Backend development</li>
      <li><strong>Databases</strong> - MongoDB, PostgreSQL, Firebase</li>
      <li><strong>Authentication</strong> - Firebase Auth, Auth0, JWT</li>
    </ul>
    <div class="tip">dYs? Keep building projects! The best way to learn is by doing.</div>`}
  ],
  app:[
    {title:"1. Choose Your Platform",content:`<p>Decide which platform(s) you want to target:</p>
    <ul>
      <li><strong>Android (Kotlin/Java)</strong> - Google Play Store</li>
      <li><strong>iOS (Swift)</strong> - Apple App Store</li>
      <li><strong>Cross-Platform (React Native)</strong> - Both stores with one codebase</li>
      <li><strong>Cross-Platform (Flutter)</strong> - Google's UI toolkit</li>
      <li><strong>Progressive Web App (PWA)</strong> - Website that behaves like an app</li>
    </ul>
    <div class="tip">dY'� <strong>Beginner tip:</strong> Start with React Native or Flutter to reach both platforms at once.</div>`},
    {title:"2. Setup Your Environment",content:`<p>Essential tools:</p>
    <ul>
      <li><strong>Android Studio</strong> - For Android development</li>
      <li><strong>Xcode</strong> - For iOS (macOS only)</li>
      <li><strong>VS Code</strong> - Lightweight editor for cross-platform dev</li>
      <li><strong>Node.js & npm</strong> - Package management</li>
      <li><strong>Expo CLI</strong> - Easiest way to start React Native</li>
      <li><strong>Flutter SDK</strong> - For Flutter development</li>
    </ul>
    <div class="code-snip"># Install Expo CLI (React Native)
npm install -g expo-cli
expo init my-first-app
cd my-first-app
expo start</div>`},
    {title:"3. Build Your First App Screen",content:`<p>Here's a simple "Hello World" in React Native:</p>
    <div class="code-snip">import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function App() {
  return (
    &lt;View style={styles.container}&gt;
      &lt;Text style={styles.title}&gt;Hello, Abhiraj!&lt;/Text&gt;
      &lt;Text style={styles.subtitle}&gt;My First App&lt;/Text&gt;
    &lt;/View&gt;
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#0a0a1a' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#00d4ff' },
  subtitle: { fontSize: 16, color: '#8888bb', marginTop: 8 },
});</div>
    <p>Run <strong>expo start</strong> and scan the QR code with Expo Go app on your phone.</p>`},
    {title:"4. UI Components & Navigation",content:`<p>Key building blocks of any app:</p>
    <ul>
      <li><strong>Components</strong> - Reusable UI pieces (Button, Card, List)</li>
      <li><strong>Navigation</strong> - React Navigation (Stack, Tab, Drawer)</li>
      <li><strong>State Management</strong> - useState, Context API, Redux</li>
      <li><strong>Networking</strong> - Fetch API, Axios</li>
      <li><strong>Storage</strong> - AsyncStorage, SQLite, Firebase</li>
    </ul>
    <div class="code-snip">npm install @react-navigation/native @react-navigation/stack
npx expo install react-native-screens react-native-safe-area-context</div>`},
    {title:"5. Add Functionality",content:`<p>Common app features and how to implement them:</p>
    <ul>
      <li><strong>Camera</strong> - expo-camera or react-native-camera</li>
      <li><strong>Location</strong> - expo-location</li>
      <li><strong>Push Notifications</strong> - expo-notifications / Firebase Cloud Messaging</li>
      <li><strong>Authentication</strong> - Firebase Auth, Supabase, or OAuth</li>
      <li><strong>In-App Purchases</strong> - RevenueCat or platform-specific APIs</li>
    </ul>
    <div class="tip">dY"O Start with Expo's vast library of APIs before ejecting to bare workflow.</div>`},
    {title:"6. Testing & Debugging",content:`<p>Ensure your app works well:</p>
    <ul>
      <li><strong>Expo Go</strong> - Test instantly on your phone</li>
      <li><strong>Android Emulator</strong> - Test different devices</li>
      <li><strong>iOS Simulator</strong> - Test on Mac (Xcode required)</li>
      <li><strong>React Native DevTools</strong> - Debugger, Profiler</li>
      <li><strong>Jest & React Native Testing Library</strong> - Unit tests</li>
    </ul>
    <div class="code-snip">npm test  # Run your test suite</div>`},
    {title:"7. Publish to App Stores",content:`<p>Steps to launch your app:</p>
    <ul>
      <li><strong>Google Play Store</strong>:
        <ul><li>Create a Google Developer account ($25 one-time)</li>
        <li>Generate a signed APK/AAB</li>
        <li>Upload to Play Console, fill in store listing</li></ul>
      </li>
      <li><strong>Apple App Store</strong>:
        <ul><li>Join Apple Developer Program ($99/year)</li>
        <li>Archive your app in Xcode</li>
        <li>Upload via App Store Connect</li></ul>
      </li>
      <li><strong>Expo EAS Build</strong> - Simplifies building for both stores</li>
    </ul>
    <div class="code-snip"># Build with Expo EAS
eas build --platform android
eas build --platform ios
eas submit --platform android</div>`},
    {title:"8. Monetization & Growth",content:`<p>Ways to make money from your app:</p>
    <ul>
      <li><strong>Paid App</strong> - Charge upfront download fee</li>
      <li><strong>In-App Purchases</strong> - Sell features, subscriptions</li>
      <li><strong>AdMob</strong> - Display ads within your app</li>
      <li><strong>Freemium</strong> - Free with premium upgrade</li>
      <li><strong>Sponsorship</strong> - Partner with brands</li>
    </ul>
    <div class="tip">dY"^ Focus on solving a real problem first, monetization second. User value drives revenue.</div>`}
  ]
};

function renderGuides(){
  const keys=['website','app','t2i','t2v'];
  const ids=['websiteGuide','appGuide','t2iGuide','t2vGuide'];
  const viewIds=['','','t2iGuideView','t2vGuideView'];
  keys.forEach((key,i)=>{
    const container=document.getElementById(ids[i]);
    if(!container) return;
    const html=guideData[key].map(s=>`
      <div class="guide-section">
        <h3>${s.title}</h3>
        ${s.content}
      </div>
    `).join('');
    container.innerHTML=html;
    if(viewIds[i]){
      const vc=document.getElementById(viewIds[i]);
      if(vc) vc.innerHTML=html;
    }
  });
}
renderGuides();
renderProjects();
renderTrending();
renderLearn();
function sendChat(){
  const input=document.getElementById('chatInput');
  const msg=input.value.trim();
  if(!msg) return;
  input.value='';
  addChatMessage(msg,'user');
  setTimeout(()=>{
    const response=generateResponse(msg);
    addChatMessage(response,'bot');
  },800+Math.random()*1200);
}
function quickPrompt(text){
  document.getElementById('chatInput').value=text;
  sendChat();
}
function addChatMessage(text,sender){
  const container=document.getElementById('chatMessages');
  const div=document.createElement('div');
  div.className='flex gap-stack-sm message-in';
  const formatted=text.replace(/```(\w*)\n?/g,'<pre><code>').replace(/```/g,'</code></pre>').replace(/\n/g,'<br>');
  if(sender==='user'){
    div.className='flex gap-stack-sm justify-end message-in';
    div.innerHTML=`
      <div class="bg-primary text-on-primary rounded-2xl rounded-tr-none p-stack-sm max-w-[80%]">
        <p class="font-body-md text-body-md">${formatted}</p>
      </div>
    `;
  } else {
    div.innerHTML=`
      <div class="w-8 h-8 rounded-lg bg-primary-container flex-shrink-0 flex items-center justify-center">
        <span class="material-symbols-outlined text-on-primary-container text-lg">smart_toy</span>
      </div>
      <div class="bg-surface-container-high rounded-2xl rounded-tl-none p-stack-sm max-w-[80%] border-l-4 border-primary">
        <p class="font-body-md text-body-md text-on-surface">${formatted}</p>
      </div>
    `;
  }
  container.appendChild(div);
  container.scrollTop=container.scrollHeight;
}
function generateResponse(msg){
  const q=msg.toLowerCase();
  let code='';
  let explanation='';

  // Arduino code generation
  if(q.includes('arduino')||q.includes('blink')||q.includes('led')){
    if(q.includes('blink')){
      code='void setup() {\n  pinMode(13, OUTPUT);\n}\n\nvoid loop() {\n  digitalWrite(13, HIGH);\n  delay(1000);\n  digitalWrite(13, LOW);\n  delay(1000);\n}';
      explanation='This is the classic Arduino LED Blink code. It turns the built-in LED (pin 13) on for 1 second, then off for 1 second.';
    }
  }
  if(q.includes('pwm')){
    code='int led = 9;\nint brightness = 0;\n\nvoid setup() {\n  pinMode(led, OUTPUT);\n}\n\nvoid loop() {\n  for(brightness = 0; brightness <= 255; brightness += 5) {\n    analogWrite(led, brightness);\n    delay(30);\n  }\n  for(brightness = 255; brightness >= 0; brightness -= 5) {\n    analogWrite(led, brightness);\n    delay(30);\n  }\n}';
    explanation='PWM (Pulse Width Modulation) controls LED brightness by varying the duty cycle. analogWrite() values range from 0 (off) to 255 (fully on).';
  }
  if(q.includes('dht11')||q.includes('temperature')&&q.includes('humidity')){
    code='#include <DHT.h>\n#define DHTPIN 2\n#define DHTTYPE DHT11\n\nDHT dht(DHTPIN, DHTTYPE);\n\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin();\n}\n\nvoid loop() {\n  float h = dht.readHumidity();\n  float t = dht.readTemperature();\n  \n  if(isnan(h) || isnan(t)) {\n    Serial.println(\"Failed to read from DHT sensor!\");\n    return;\n  }\n  \n  Serial.print(\"Humidity: \");\n  Serial.print(h);\n  Serial.print(\"% Temperature: \");\n  Serial.print(t);\n  Serial.println(\"A�C\");\n  delay(2000);\n}';
    explanation='DHT11/DHT22 temperature and humidity sensor reading. Uses the DHT library. Connect VCC to 5V, GND to GND, Data to pin 2.';
  }
  if(q.includes('esp8266')||q.includes('wifi')){
    code='#include <ESP8266WiFi.h>\n\nconst char* ssid = \"YourWiFiName\";\nconst char* password = \"YourWiFiPassword\";\n\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(ssid, password);\n  \n  while(WiFi.status() != WL_CONNECTED) {\n    delay(500);\n    Serial.print(\".\");\n  }\n  \n  Serial.println(\"\");\n  Serial.print(\"Connected to WiFi! IP: \");\n  Serial.println(WiFi.localIP());\n}\n\nvoid loop() {\n  // Your code here\n}';
    explanation='Connect your ESP8266 to WiFi. The built-in LED (GPIO2) often blinks when connected. Check the Serial Monitor for the IP address.';
  }

  // Python code generation
  if(q.includes('python')){
    if(q.includes('calculator')){
      code='def calculator():\n    a = float(input(\"Enter first number: \"))\n    op = input(\"Enter operator (+, -, *, /): \")\n    b = float(input(\"Enter second number: \"))\n    \n    if op == \"+\": result = a + b\n    elif op == \"-\": result = a - b\n    elif op == \"*\": result = a * b\n    elif op == \"/\": result = a / b if b != 0 else \"Error: Division by zero\"\n    else: result = \"Invalid operator\"\n    \n    print(f\"Result: {result}\")\n\ncalculator()';
      explanation='A simple Python calculator that takes user input and performs basic arithmetic operations.';
    } else if(q.includes('dht11')||q.includes('sensor')){
      code='import Adafruit_DHT\nimport time\n\nsensor = Adafruit_DHT.DHT11\npin = 4  # GPIO pin\n\nwhile True:\n    humidity, temperature = Adafruit_DHT.read_retry(sensor, pin)\n    if humidity is not None and temperature is not None:\n        print(f\"Temp: {temperature:.1f}A�C  Humidity: {humidity:.1f}%\")\n    else:\n        print(\"Failed to read sensor\")\n    time.sleep(2)';
      explanation='Python code to read DHT11 sensor using Raspberry Pi GPIO. Install with: pip install Adafruit_DHT';
    } else {
      code='# Python Hello World\nprint(\"Hello from Abhiraj Arduino Hub!\")\n\n# Variables\nname = \"Abhiraj\"\nage = 2026 - 2000\nprint(f\"{name} is {age} years old\")\n\n# List comprehension\nsquares = [x**2 for x in range(10)]\nprint(\"Squares:\", squares)';
      explanation='Python basics - variables, f-strings, and list comprehension. Python is great for Arduino data analysis and automation!';
    }
  }

  // Java code generation
  if(q.includes('java')){
    if(q.includes('calculator')){
      code='import java.util.Scanner;\n\npublic class Calculator {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        \n        System.out.print(\"Enter first number: \");\n        double a = sc.nextDouble();\n        \n        System.out.print(\"Enter operator (+, -, *, /): \");\n        char op = sc.next().charAt(0);\n        \n        System.out.print(\"Enter second number: \");\n        double b = sc.nextDouble();\n        \n        double result;\n        switch(op) {\n            case \'+\': result = a + b; break;\n            case \'-\': result = a - b; break;\n            case \'*\': result = a * b; break;\n            case \'/\': result = b != 0 ? a / b : Double.NaN; break;\n            default: System.out.println(\"Invalid operator\"); return;\n        }\n        \n        System.out.println(\"Result: \" + result);\n        sc.close();\n    }\n}';
      explanation='A Java calculator using switch statement and Scanner for user input. Compile with: javac Calculator.java && java Calculator';
    } else {
      code='public class HelloWorld {\n    public static void main(String[] args) {\n        System.out.println(\"Hello from Abhiraj Arduino Hub!\");\n        \n        // Arrays and loops\n        String[] projects = {\"LED\", \"Sensor\", \"Robot\"};\n        for(String p : projects) {\n            System.out.println(\"Project: \" + p);\n        }\n    }\n}';
      explanation='Java basics - class structure, arrays, and enhanced for-loop. Java is widely used for Android apps and enterprise software.';
    }
  }

  // CSS code generation
  if(q.includes('css')){
    if(q.includes('spinner')||q.includes('animation')){
      code='.spinner {\n    width: 50px;\n    height: 50px;\n    border: 5px solid #f3f3f3;\n    border-top: 5px solid #00d4ff;\n    border-radius: 50%;\n    animation: spin 1s linear infinite;\n}\n\n@keyframes spin {\n    0% { transform: rotate(0deg); }\n    100% { transform: rotate(360deg); }\n}';
      explanation='Pure CSS loading spinner using border-radius and keyframe animation. The border-top creates the spinning effect.';
    } else {
      code='/* Modern Button Styles */\n.btn {\n    padding: 12px 24px;\n    border: none;\n    border-radius: 12px;\n    background: linear-gradient(135deg, #00d4ff, #7c3aed);\n    color: white;\n    font-size: 16px;\n    font-weight: 600;\n    cursor: pointer;\n    transition: all 0.3s ease;\n    box-shadow: 0 4px 20px rgba(0,212,255,0.3);\n}\n\n.btn:hover {\n    transform: translateY(-2px);\n    box-shadow: 0 8px 30px rgba(0,212,255,0.4);\n}\n\n.btn:active {\n    transform: scale(0.98);\n}';
      explanation='Modern CSS button with gradient background, smooth hover/active transitions, and a glowing shadow effect.';
    }
  }

  // Smart home / automation
  if(q.includes('smart home')||q.includes('home automation')){
    code='#include <ESP8266WiFi.h>\n#include <ESP8266WebServer.h>\n\nconst char* ssid = \"YourWiFi\";\nconst char* pass = \"YourPass\";\nESP8266WebServer server(80);\n\nint relay1 = 5, relay2 = 4;\n\nvoid setup() {\n    pinMode(relay1, OUTPUT);\n    pinMode(relay2, OUTPUT);\n    WiFi.begin(ssid, pass);\n    while(WiFi.status() != WL_CONNECTED) delay(500);\n    \n    server.on(\"/\", []() {\n        server.send(200, \"text/html\", \"<h1>Smart Home</h1><a href=\\\"/on1\\\">Light ON</a><br><a href=\\\"/off1\\\">Light OFF</a>\");\n    });\n    server.on(\"/on1\", []() { digitalWrite(relay1, HIGH); server.sendHeader(\"Location\",\"/\"); server.send(303); });\n    server.on(\"/off1\", []() { digitalWrite(relay1, LOW); server.sendHeader(\"Location\",\"/\"); server.send(303); });\n    server.begin();\n}\n\nvoid loop() { server.handleClient(); }';
    explanation='ESP8266 web server-based smart home control. Control relays through a web interface. Add more endpoints for additional devices.';
  }

  // I2C
  if(q.includes('i2c')){
    code='#include <Wire.h>\n\nvoid setup() {\n  Wire.begin();  // Join I2C bus as master\n  Serial.begin(9600);\n}\n\nvoid loop() {\n  Wire.requestFrom(0x27, 2);  // Request from slave\n  while(Wire.available()) {\n    char c = Wire.read();\n    Serial.print(c);\n  }\n  delay(500);\n}';
    explanation='I2C (Inter-Integrated Circuit) communication protocol. SDA and SCL pins are A4 and A5 on Arduino Uno. Multiple devices can share the same bus.';
  }

  // 10 project ideas
  if(q.includes('10 project')||q.includes('project ideas')){
    return 'Here are <strong>10 Arduino project ideas for beginners:</strong><br><br>'+
      '1. <strong>Smart Plant Watering System</strong> - Soil moisture + pump<br>'+
      '2. <strong>Motion-Activated Night Light</strong> - PIR + LED<br>'+
      '3. <strong>Digital Thermometer</strong> - LM35 + LCD<br>'+
      '4. <strong>Bluetooth RC Car</strong> - HC-05 + motors<br>'+
      '5. <strong>RFID Door Lock</strong> - MFRC522 + solenoid<br>'+
      '6. <strong>Weather Station</strong> - DHT22 + BMP180 + OLED<br>'+
      '7. <strong>Ultrasonic Distance Meter</strong> - HC-SR04 + LCD<br>'+
      '8. <strong>Voice Controlled Lights</strong> - Bluetooth + relay<br>'+
      '9. <strong>Rain Alert System</strong> - Rain sensor + buzzer<br>'+
      '10. <strong>Smart Dustbin</strong> - Ultrasonic + servo<br><br>'+
      'Check our <strong>Projects</strong> section for full code and components!';
  }

  // Fallback for other queries
  if(code){
    return `<strong>Abhiraj AI:</strong> ${explanation}<br><br><pre><code>${code}</code></pre>`;
  }

  // General knowledge about queries
  if(q.includes('hello')||q.includes('hi')||q.includes('hey')){
    return 'Hey there! I\'m <strong>Abhiraj AI</strong> dYs? Ready to help with Arduino, Python, Java, CSS, or electronics. What would you like to learn?';
  }
  if(q.includes('arduino')){
    return 'Arduino is an open-source electronics platform based on easy-to-use hardware and software. We have <strong>108 projects</strong> in our library! Check the Projects section or ask me for specific code.';
  }
  if(q.includes('who')&&(q.includes('you')||q.includes('are'))){
    return 'I\'m <strong>Abhiraj AI</strong>, the intelligent assistant of Abhiraj Arduino Hub. I can help you with Arduino projects, write code in Python/Java/CSS, explain electronics, and much more! Built with �?�,? by Abhiraj.';
  }

  return 'Great question! I can help you with:<br><br>'+
    '�?� <strong>Arduino</strong> - Code, wiring, tutorials<br>'+
    '�?� <strong>Python</strong> - Code, libraries, automation<br>'+
    '�?� <strong>Java</strong> - OOP, algorithms, apps<br>'+
    '�?� <strong>CSS</strong> - Styling, animations, layouts<br>'+
    '�?� <strong>Electronics</strong> - Components, circuits<br><br>'+
    'Can you be more specific about what you need? Try "write Arduino code for...", "explain...", or check our <strong>Quick Prompts</strong> on the left!';
}

// ======== LEARN ========
function renderLearn(){
  ['python','java','css'].forEach(lang=>{
    const container=document.getElementById(lang+'Topics');
    if(!container) return;
    container.innerHTML=learnData[lang].map((t,i)=>`
      <div class="learn-topic" onclick="openLearnTopic('${lang}',${i})">
        <span>${t.title}</span>
        <span class="arrow">�+'</span>
      </div>
    `).join('');
  });
}
function openLearnTopic(lang,idx){
  const topic=learnData[lang][idx];
  document.getElementById('learnModalTitle').textContent=topic.title;
  document.getElementById('learnModalContent').innerHTML=topic.content.replace(/```(\w*)\n?/g,'<pre><code>').replace(/```/g,'</code></pre>').replace(/\n/g,'<br>');
  document.getElementById('learnModal').classList.add('show');
}
function closeLearnModal(){
  document.getElementById('learnModal').classList.remove('show');
}
document.getElementById('learnModal').addEventListener('click',function(e){
  if(e.target===this) closeLearnModal();
});

