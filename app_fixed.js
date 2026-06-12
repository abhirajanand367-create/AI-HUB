// ======== PROJECTS DATA (108 Projects) ========
const projects = [
  // --- BEGINNER (72 projects) ---
  {id:1,title:"LED Blink",diff:"beginner",desc:"Make an LED blink on and off using Arduino. The classic first project!",code:"void setup() {\n  __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__;\n  delay(1000);\n  __CORRUPTED__;\n  delay(1000);\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor","Breadboard","Jumper Wires"],icon:"\uD83D\uDCA1"},
  {id:2,title:"Traffic Light",diff:"beginner",desc:"Simulate a traffic light system with red, yellow, and green LEDs.",code:"int red=11, yel=10, grn=9;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__; delay(3000);\n  __CORRUPTED__; __CORRUPTED__; delay(500);\n  __CORRUPTED__; __CORRUPTED__; delay(3000);\n  __CORRUPTED__;\n}",comps:["Arduino Uno","Red LED","Yellow LED","Green LED","3x 220\u03a9 Resistors"],icon:"\uD83D\uDEA6"},
  {id:3,title:"Push Button LED",diff:"beginner",desc:"Control an LED using a push button switch.",code:"int led=13, btn=2;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  if(digitalRead(btn)==HIGH) __CORRUPTED__;\n  else __CORRUPTED__;\n}",comps:["Arduino Uno","LED","Push Button","10k\u03a9 Resistor","220\u03a9 Resistor"],icon:"\uD83D\uDD18"},
  {id:4,title:"RGB LED Controller",diff:"beginner",desc:"Control an RGB LED to produce different colors.",code:"int r=9,g=10,b=11;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; delay(500);\n  __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; delay(500);\n  __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; delay(500);\n}",comps:["Arduino Uno","RGB LED","3x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF08"},
  {id:5,title:"POT Reading",diff:"beginner",desc:"Read a potentiometer value and display it on the Serial Monitor.",code:"int pot=A0;\nvoid setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(pot);\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","10k\u03a9 Potentiometer","Breadboard","Jumper Wires"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:6,title:"Light Sensor (LDR)",diff:"beginner",desc:"Measure light intensity using an LDR and display on serial.",code:"int ldr=A0;\nvoid setup() {\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(ldr);\n  Serial.print(\"Light: \"); Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","LDR (Light Dependent Resistor)","10k\u03a9 Resistor","Breadboard"],icon:"\u2600\uFE0F"},
  {id:7,title:"Temperature Alarm",diff:"beginner",desc:"Trigger an alarm when temperature exceeds a threshold using LM35.",code:"int lm35=A0;\nvoid setup() {\n  Serial.begin(9600);\n  __CORRUPTED__;\n}\nvoid loop() {\n  int val=analogRead(lm35);\n  float temp=(val*5.0/1023)*100;\n  if(temp>30) __CORRUPTED__;\n  else __CORRUPTED__;\n  delay(1000);\n}",comps:["Arduino Uno","LM35 Temp Sensor","Buzzer","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:8,title:"Servo Sweep",diff:"beginner",desc:"Sweep a servo motor back and forth using Arduino.",code:"#include <Servo.h>\nServo s;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  for(int i=0;i<=180;i++){ s.write(i); delay(10); }\n  for(int i=180;i>=0;i--){ s.write(i); delay(10); }\n}",comps:["Arduino Uno","Servo Motor (SG90)","Jumper Wires"],icon:"\uD83D\uDD04"},
  {id:9,title:"Buzzer Melody",diff:"beginner",desc:"Play a melody using a piezo buzzer.",code:"int buzzer=8;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  __CORRUPTED__; delay(500);\n  __CORRUPTED__; delay(500);\n  __CORRUPTED__; delay(500);\n  noTone(buzzer); delay(1000);\n}",comps:["Arduino Uno","Piezo Buzzer","Jumper Wires"],icon:"\uD83D\uDD14"},
  {id:10,title:"Ultrasonic Distance",diff:"beginner",desc:"Measure distance using an HC-SR04 ultrasonic sensor.",code:"int trig=9, echo=10;\nvoid setup() {\n  Serial.begin(9600);\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__; delayMicroseconds(2);\n  __CORRUPTED__; delayMicroseconds(10); __CORRUPTED__;\n  long dur=__CORRUPTED__;\n  float dist=dur*0.034/2;\n  Serial.print(\"Distance: \"); Serial.print(dist); Serial.println(\" cm\");\n  delay(500);\n}",comps:["Arduino Uno","HC-SR04 Ultrasonic","Breadboard","Jumper Wires"],icon:"\uD83D\uDCCF"},
  {id:11,title:"7-Segment Display",diff:"beginner",desc:"Display numbers on a 7-segment display.",code:"int seg[]={2,3,4,5,6,7,8,9};\nint nums[10][8]={\n  {1,1,1,1,1,1,0,0},\n  {0,1,1,0,0,0,0,0},\n  {1,1,0,1,1,0,1,0},\n  {1,1,1,1,0,0,1,0},\n  {0,1,1,0,0,1,1,0},\n  {1,0,1,1,0,1,1,0},\n  {1,0,1,1,1,1,1,0},\n  {1,1,1,0,0,0,0,0},\n  {1,1,1,1,1,1,1,0},\n  {1,1,1,1,0,1,1,0}\n};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int n=0;n<10;n++){\n    for(int i=0;i<8;i++) __CORRUPTED__;\n    delay(1000);\n  }\n}",comps:["Arduino Uno","7-Segment Display","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDD22"},
  {id:12,title:"LED Pattern",diff:"beginner",desc:"Create a running LED light pattern with 8 LEDs.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int i=0;i<8;i++){ __CORRUPTED__; delay(100); __CORRUPTED__; }\n  for(int i=7;i>=0;i--){ __CORRUPTED__; delay(100); __CORRUPTED__; }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\u2728"},
  {id:13,title:"Tilt Sensor",diff:"beginner",desc:"Detect tilt using a tilt/vibration sensor.",code:"int tilt=2, led=13;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  if(digitalRead(tilt)==HIGH) __CORRUPTED__;\n  else __CORRUPTED__;\n}",comps:["Arduino Uno","Tilt Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCF3"},
  {id:14,title:"Relay Control",diff:"beginner",desc:"Control a high-voltage device using a relay module.",code:"int relay=8;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  __CORRUPTED__; delay(2000);\n  __CORRUPTED__; delay(2000);\n}",comps:["Arduino Uno","5V Relay Module","Jumper Wires","AC appliance (optional)"],icon:"\uD83D\uDD0C"},
  {id:15,title:"Flex Sensor",diff:"beginner",desc:"Read a flex sensor and display its value.",code:"int flex=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(flex);\n  Serial.println(val);\n  delay(200);\n}",comps:["Arduino Uno","Flex Sensor","10k\u03a9 Resistor","Breadboard"],icon:"\uD83D\uDCCE"},
  {id:16,title:"Sound Activated LED",diff:"beginner",desc:"Turn on an LED when sound is detected using a sound sensor.",code:"int sound=A0, led=13;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(sound);\n  if(val>100) __CORRUPTED__;\n  else __CORRUPTED__;\n  delay(50);\n}",comps:["Arduino Uno","Sound Sensor Module","LED","220\u03a9 Resistor"],icon:"\uD83C\uDFA4"},
  {id:17,title:"PIR Motion Detector",diff:"beginner",desc:"Detect motion using a PIR sensor and light an LED.",code:"int pir=2, led=13;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(digitalRead(pir)==HIGH){\n    __CORRUPTED__;\n    Serial.println(\"Motion Detected!\");\n  } else __CORRUPTED__;\n}",comps:["Arduino Uno","PIR Sensor","LED","220\u03a9 Resistor","Breadboard"],icon:"\uD83D\uDEB6"},
  {id:18,title:"Joystick Control",diff:"beginner",desc:"Read a 2-axis joystick values.",code:"int vrx=A0, vry=A1, sw=2;\nvoid setup() {\n  Serial.begin(9600);\n  __CORRUPTED__;\n}\nvoid loop() {\n  int x=analogRead(vrx);\n  int y=analogRead(vry);\n  int btn=digitalRead(sw);\n  Serial.print(x); Serial.print(\" \");\n  Serial.print(y); Serial.print(\" \");\n  Serial.println(btn);\n  delay(200);\n}",comps:["Arduino Uno","2-Axis Joystick","Breadboard","Jumper Wires"],icon:"\uD83C\uDFAE"},
  {id:19,title:"Thermistor Temp",diff:"beginner",desc:"Measure temperature with a thermistor.",code:"int therm=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(therm);\n  float r=10000*(1023.0/val-1);\n  float temp=1/(log(r/10000)/3975+1/298.15)-273.15;\n  Serial.print(temp); Serial.println(\" C\");\n  delay(1000);\n}",comps:["Arduino Uno","10k\u03a9 Thermistor","10k\u03a9 Resistor","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:20,title:"IR Remote Control",diff:"beginner",desc:"Receive IR signals from a remote control.",code:"#include <IRremote.h>\nint recv=11;\nIRrecv ir(recv);\ndecode_results res;\nvoid setup() {\n  Serial.begin(9600);\n  ir.enableIRIn();\n}\nvoid loop() {\n  if(ir.decode(&res)){\n    __CORRUPTED__;\n    ir.resume();\n  }\n}",comps:["Arduino Uno","IR Receiver (VS1838)","IR Remote","Breadboard"],icon:"\uD83D\uDCF1"},
  {id:21,title:"Rain Sensor",diff:"beginner",desc:"Detect rain using a rain sensor module.",code:"int rain=A0;\nvoid setup() {\n  Serial.begin(9600);\n  __CORRUPTED__;\n}\nvoid loop() {\n  int val=analogRead(rain);\n  if(val<500) __CORRUPTED__;\n  else __CORRUPTED__;\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","Rain Sensor Module","Buzzer","Jumper Wires"],icon:"\uD83C\uDF27\uFE0F"},
  {id:22,title:"Gas Sensor",diff:"beginner",desc:"Detect smoke/gas using MQ-2 sensor.",code:"int gas=A0;\nvoid setup() {\n  Serial.begin(9600);\n  __CORRUPTED__;\n}\nvoid loop() {\n  int val=analogRead(gas);\n  if(val>400) __CORRUPTED__;\n  else __CORRUPTED__;\n  Serial.println(val);\n  delay(500);\n}",comps:["Arduino Uno","MQ-2 Gas Sensor","Buzzer","LED","Breadboard"],icon:"\uD83D\uDCA8"},
  {id:23,title:"Soil Moisture",diff:"beginner",desc:"Measure soil moisture for a plant watering system.",code:"int soil=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(soil);\n  Serial.print(\"Moisture: \"); Serial.println(val);\n  delay(1000);\n}",comps:["Arduino Uno","Soil Moisture Sensor","Breadboard","Jumper Wires"],icon:"\uD83C\uDF31"},
  {id:24,title:"Heartbeat Sensor",diff:"beginner",desc:"Measure heart rate using a pulse sensor.",code:"int pulse=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(pulse);\n  Serial.println(val);\n  delay(10);\n}",comps:["Arduino Uno","Pulse/Heartbeat Sensor","Jumper Wires"],icon:"\u2764\uFE0F"},
  {id:25,title:"Touch Sensor",diff:"beginner",desc:"Use a capacitive touch sensor to control an LED.",code:"int touch=2, led=13;\nvoid setup() {\n  __CORRUPTED__;\n  __CORRUPTED__;\n}\nvoid loop() {\n  if(digitalRead(touch)==HIGH) __CORRUPTED__;\n  else __CORRUPTED__;\n}",comps:["Arduino Uno","Touch Sensor Module","LED","220\u03a9 Resistor"],icon:"\uD83D\uDC46"},
  {id:26,title:"Vibration Motor",diff:"beginner",desc:"Control a vibration motor using Arduino.",code:"int vib=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  __CORRUPTED__; delay(1000);\n  __CORRUPTED__; delay(1000);\n}",comps:["Arduino Uno","Vibration Motor","NPN Transistor","1k\u03a9 Resistor"],icon:"\uD83D\uDCF3"},
  {id:27,title:"Laser Module",diff:"beginner",desc:"Control a laser pointer module with Arduino.",code:"int laser=8;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  __CORRUPTED__; delay(500);\n  __CORRUPTED__; delay(500);\n}",comps:["Arduino Uno","Laser Diode Module","Jumper Wires"],icon:"\uD83D\uDDA6"},
  {id:28,title:"Reed Switch",diff:"beginner",desc:"Detect magnetic field using a reed switch.",code:"int reed=2, led=13;\nvoid setup() {\n  __CORRUPTED__;\n  __CORRUPTED__;\n}\nvoid loop() {\n  if(digitalRead(reed)==HIGH) __CORRUPTED__;\n  else __CORRUPTED__;\n}",comps:["Arduino Uno","Reed Switch","Magnet","LED","220\u03a9 Resistor"],icon:"\uD83E\uDDF2"},
  {id:29,title:"DC Motor Speed",diff:"beginner",desc:"Control DC motor speed using PWM and a transistor.",code:"int motor=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  for(int i=0;i<=255;i+=5){ __CORRUPTED__; delay(50); }\n  for(int i=255;i>=0;i-=5){ __CORRUPTED__; delay(50); }\n}",comps:["Arduino Uno","DC Motor","NPN Transistor","1k\u03a9 Resistor","Diode","Battery"],icon:"\u26A1"},
  {id:30,title:"Stepper Motor",diff:"beginner",desc:"Control a 28BYJ-48 stepper motor with ULN2003 driver.",code:"#include <Stepper.h>\nint steps=2048;\nStepper s(steps,8,10,9,11);\nvoid setup() { s.setSpeed(10); }\nvoid loop() {\n  s.step(steps); delay(1000);\n  s.step(-steps); delay(1000);\n}",comps:["Arduino Uno","28BYJ-48 Stepper Motor","ULN2003 Driver","Jumper Wires"],icon:"\u2699\uFE0F"},
  {id:31,title:"LCD Hello World",diff:"beginner",desc:"Display text on a 16x2 LCD screen (I2C).",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  lcd.init(); lcd.backlight();\n  lcd.setCursor(0,0);\n  lcd.print(\"Hello, World!\");\n}\nvoid loop() {}",comps:["Arduino Uno","16x2 LCD I2C","Jumper Wires"],icon:"\uD83D\uDDA5\uFE0F"},
  {id:32,title:"Keypad Lock",diff:"beginner",desc:"Use a 4x4 keypad to enter a password and unlock an LED.",code:"#include <Keypad.h>\nchar keys[4][4]={{'1','2','3','A'},{'4','5','6','B'},{'7','8','9','C'},{'*','0','#','D'}};\nbyte rPins[4]={9,8,7,6}, cPins[4]={5,4,3,2};\nKeypad kp(makeKeymap(keys),rPins,cPins,4,4);\nchar pwd[]=\"1234\", inp[5]; int i=0;\nvoid setup() { __CORRUPTED__; Serial.begin(9600); }\nvoid loop() {\n  char key=kp.getKey();\n  if(key){\n    inp[i++]=key; Serial.print(key);\n    if(i==4){\n      inp[i]='\\0';\n      if(__CORRUPTED__==0){ __CORRUPTED__; delay(1000); __CORRUPTED__; }\n      i=0;\n    }\n  }\n}",comps:["Arduino Uno","4x4 Keypad","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD10"},
  {id:33,title:"LED Brightness PWM",diff:"beginner",desc:"Control LED brightness using PWM.",code:"int led=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  for(int i=0;i<=255;i++){ __CORRUPTED__; delay(10); }\n  for(int i=255;i>=0;i--){ __CORRUPTED__; delay(10); }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD06"},
  {id:34,title:"Fading LED",diff:"beginner",desc:"Gradually fade an LED in and out.",code:"int led=9;\nvoid setup() {}\nvoid loop() {\n  for(int b=0;b<=255;b++){ __CORRUPTED__; delay(5); }\n  for(int b=255;b>=0;b--){ __CORRUPTED__; delay(5); }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83C\uDF05"},
  {id:35,title:"Button Counter",diff:"beginner",desc:"Count button presses and display on serial.",code:"int btn=2, count=0, last=0;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int cur=digitalRead(btn);\n  if(last==0 && cur==1){ count++; Serial.println(count); }\n  last=cur;\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor"],icon:"\uD83D\uDD22"},
  {id:36,title:"Reaction Timer",diff:"beginner",desc:"Test your reaction time with an LED and button.",code:"int led=13, btn=2;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  __CORRUPTED__);\n  __CORRUPTED__;\n  unsigned long t=millis();\n  while(digitalRead(btn)==LOW){}\n  unsigned long rt=millis()-t;\n  __CORRUPTED__;\n  Serial.print(\"Reaction: \"); Serial.print(rt); Serial.println(\"ms\");\n  delay(2000);\n}",comps:["Arduino Uno","LED","Push Button","10k\u03a9 Resistor"],icon:"\u23F1\uFE0F"},
  {id:37,title:"Light-Activated LED",diff:"beginner",desc:"Turn on LED when it's dark using LDR.",code:"int ldr=A0, led=13;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int val=analogRead(ldr);\n  if(val<300) __CORRUPTED__;\n  else __CORRUPTED__;\n  delay(200);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","LED","220\u03a9 Resistor"],icon:"\uD83C\uDF19"},
  {id:38,title:"Temperature LED",diff:"beginner",desc:"Show temperature range with different colored LEDs.",code:"int lm35=A0;\nint leds[]={9,10,11};\nvoid setup() {\n  for(int i=0;i<3;i++) __CORRUPTED__;\n}\nvoid loop() {\n  int val=analogRead(lm35);\n  float t=(val*5.0/1023)*100;\n  if(t<25){ __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; }\n  else if(t<35){ __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; }\n  else { __CORRUPTED__; __CORRUPTED__; __CORRUPTED__; }\n  delay(500);\n}",comps:["Arduino Uno","LM35","3x LEDs","3x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:39,title:"Digital Dice",diff:"beginner",desc:"Simulate a dice roll with 6 LEDs.",code:"int leds[]={2,3,4,5,6,7};\nvoid setup() {\n  for(int i=0;i<6;i++) __CORRUPTED__;\n  randomSeed(analogRead(0));\n}\nvoid loop() {\n  int r=__CORRUPTED__;\n  for(int i=0;i<6;i++){\n    if(i<r) __CORRUPTED__;\n    else __CORRUPTED__;\n  }\n  delay(500);\n}",comps:["Arduino Uno","6x LEDs","6x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDFB2"},
  {id:40,title:"Volume Indicator",diff:"beginner",desc:"Show sound level with an LED bar graph.",code:"int mic=A0;\nint leds[]={3,4,5,6,7,8,9,10};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  int v=analogRead(mic);\n  int n=__CORRUPTED__;\n  for(int i=0;i<8;i++){\n    if(i<n) __CORRUPTED__;\n    else __CORRUPTED__;\n  }\n  delay(50);\n}",comps:["Arduino Uno","Microphone Module","8x LEDs","8x 220\u03a9 Resistors"],icon:"\uD83D\uDCCA"},
  {id:41,title:"Night Lamp",diff:"beginner",desc:"Auto night lamp that turns on in darkness.",code:"int ldr=A0, led=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  int v=analogRead(ldr);\n  int b=__CORRUPTED__;\n  __CORRUPTED__);\n  delay(100);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","LED","Breadboard"],icon:"\uD83D\uDCA1"},
  {id:42,title:"Water Level Indicator",diff:"beginner",desc:"Detect water level using conductive probes.",code:"int lvl[]={A0,A1,A2};\nint leds[]={9,10,11};\nvoid setup() {\n  for(int i=0;i<3;i++){ __CORRUPTED__; __CORRUPTED__; }\n}\nvoid loop() {\n  for(int i=0;i<3;i++){\n    if(analogRead(lvl[i])>300) __CORRUPTED__;\n    else __CORRUPTED__;\n  }\n  delay(200);\n}",comps:["Arduino Uno","3x Probes","3x LEDs","3x 220\u03a9 Resistors","1M\u03a9 Resistors"],icon:"\uD83D\uDCA7"},
  {id:43,title:"Button Toggle",diff:"beginner",desc:"Toggle an LED on/off with a single button press.",code:"int led=13, btn=2, state=0, last=0;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  int cur=digitalRead(btn);\n  if(last==0 && cur==1) state=!state;\n  __CORRUPTED__;\n  last=cur;\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDD18"},
  {id:44,title:"Random LED",diff:"beginner",desc:"Display random LED patterns.",code:"int leds[]={3,4,5,6};\nvoid setup() {\n  for(int i=0;i<4;i++) __CORRUPTED__;\n  randomSeed(analogRead(0));\n}\nvoid loop() {\n  for(int i=0;i<4;i++) __CORRUPTED__);\n  delay(200);\n}",comps:["Arduino Uno","4x LEDs","4x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF86"},
  {id:45,title:"Serial Echo",diff:"beginner",desc:"Echo back whatever you type in Serial Monitor.",code:"void setup() { Serial.begin(9600); }\nvoid loop() {\n  if(Serial.available()){\n    char c=Serial.read();\n    Serial.print(\"You typed: \");\n    Serial.println(c);\n  }\n}",comps:["Arduino Uno","USB Cable"],icon:"\uD83D\uDCE8"},
  {id:46,title:"Blink Without Delay",diff:"beginner",desc:"Blink an LED without using delay().",code:"int led=13;\nunsigned long prev=0;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  unsigned long cur=millis();\n  if(cur-prev>=1000){\n    prev=cur;\n    __CORRUPTED__);\n  }\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\u23F0"},
  {id:47,title:"Analog Read Serial",diff:"beginner",desc:"Read analog values and plot them.",code:"void setup() { Serial.begin(9600); }\nvoid loop() {\n  int val=analogRead(A0);\n  Serial.println(val);\n  delay(100);\n}",comps:["Arduino Uno","Potentiometer","Breadboard"],icon:"\uD83D\uDCC8"},
  {id:48,title:"LED Bar Graph",diff:"beginner",desc:"Display a value on an LED bar graph.",code:"int leds[]={2,3,4,5,6,7,8,9,10,11};\nvoid setup() {\n  for(int i=0;i<10;i++) __CORRUPTED__;\n}\nvoid loop() {\n  int v=analogRead(A0);\n  int n=__CORRUPTED__;\n  for(int i=0;i<10;i++){\n    if(i<n) __CORRUPTED__;\n    else __CORRUPTED__;\n  }\n}",comps:["Arduino Uno","10x LEDs","10x 220\u03a9 Resistors","Potentiometer"],icon:"\uD83D\uDCCA"},
  {id:49,title:"Knight Rider LED",diff:"beginner",desc:"The famous KITT scanner effect from Knight Rider.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int i=0;i<8;i++){ __CORRUPTED__; delay(60); __CORRUPTED__; }\n  for(int i=6;i>=1;i--){ __CORRUPTED__; delay(60); __CORRUPTED__; }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDE97"},
  {id:50,title:"Binary Counter",diff:"beginner",desc:"Count from 0 to 255 in binary using 8 LEDs.",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int n=0;n<256;n++){\n    for(int i=0;i<8;i++) __CORRUPTED__&1);\n    delay(200);\n  }\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83D\uDCBB"},
  {id:51,title:"Servo Pot Control",diff:"beginner",desc:"Control servo position with a potentiometer.",code:"#include <Servo.h>\nServo s;\nint pot=A0;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  int v=analogRead(pot);\n  int a=__CORRUPTED__;\n  s.write(a);\n  delay(15);\n}",comps:["Arduino Uno","Servo Motor","10k\u03a9 Potentiometer","Breadboard"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:52,title:"Piano Buzzer",diff:"beginner",desc:"Play musical notes with 4 buttons and a buzzer.",code:"int notes[]={262,294,330,349};\nint btns[]={2,3,4,5};\nint buzzer=8;\nvoid setup() {\n  for(int i=0;i<4;i++) __CORRUPTED__;\n  __CORRUPTED__;\n}\nvoid loop() {\n  for(int i=0;i<4;i++){\n    if(digitalRead(btns[i])==HIGH) __CORRUPTED__;\n  }\n  noTone(buzzer);\n}",comps:["Arduino Uno","Piezo Buzzer","4x Push Buttons","4x 10k\u03a9 Resistors"],icon:"\uD83C\uDFB9"},
  {id:53,title:"RFID Reader",diff:"beginner",desc:"Read RFID tags and display UID on Serial.",code:"#include <MFRC522.h>\n#include <SPI.h>\n#define SS_PIN 10\n#define RST_PIN 9\nMFRC522 rfid(SS_PIN,RST_PIN);\nvoid setup() {\n  Serial.begin(9600);\n  SPI.begin(); rfid.PCD_Init();\n}\nvoid loop() {\n  if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){\n    for(int i=0;i<rfid.uid.size;i++){ __CORRUPTED__; Serial.print(\" \"); }\n    Serial.println();\n    rfid.PICC_HaltA();\n  }\n}",comps:["Arduino Uno","MFRC522 RFID Module","RFID Tags","Jumper Wires"],icon:"\uD83C\uDFF7\uFE0F"},
  {id:54,title:"DHT11 Sensor",diff:"beginner",desc:"Read temperature and humidity with DHT11.",code:"#include <DHT.h>\n#define DHTPIN 2\n#define DHTTYPE DHT11\nDHT dht(DHTPIN,DHTTYPE);\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin();\n}\nvoid loop() {\n  float h=dht.readHumidity();\n  float t=dht.readTemperature();\n  Serial.print(\"Hum: \"); Serial.print(h);\n  Serial.print(\" Temp: \"); Serial.println(t);\n  delay(2000);\n}",comps:["Arduino Uno","DHT11 Sensor","Breadboard","Jumper Wires"],icon:"\uD83C\uDF21\uFE0F"},
  {id:55,title:"Hall Effect Sensor",diff:"beginner",desc:"Detect magnetic field using a Hall effect sensor.",code:"int hall=A0, led=13;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int v=analogRead(hall);\n  if(v<500) __CORRUPTED__;\n  else __CORRUPTED__;\n  Serial.println(v);\n  delay(200);\n}",comps:["Arduino Uno","Hall Effect Sensor (A3144)","LED","220\u03a9 Resistor"],icon:"\uD83E\uDDF2"},
  {id:56,title:"Photoresistor Nightlight",diff:"beginner",desc:"Automatic night light with photoresistor.",code:"int ldr=A0, led=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  int v=analogRead(ldr);\n  int b=__CORRUPTED__;\n  __CORRUPTED__);\n  delay(50);\n}",comps:["Arduino Uno","Photoresistor","10k\u03a9 Resistor","LED","Breadboard"],icon:"\uD83C\uDF03"},
  {id:57,title:"Morse Code",diff:"beginner",desc:"Flash an LED in Morse code pattern (SOS).",code:"int led=13;\nvoid setup() { __CORRUPTED__; }\nvoid dot(){ __CORRUPTED__; delay(200); __CORRUPTED__; delay(200); }\nvoid dash(){ __CORRUPTED__; delay(600); __CORRUPTED__; delay(200); }\nvoid loop() {\n  dot();dot();dot();dash();dash();dash();dot();dot();dot();\n  delay(2000);\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCE1"},
  {id:58,title:"Potentiometer Servo",diff:"beginner",desc:"Control a servo with a potentiometer.",code:"#include <Servo.h>\nServo s;\nint pot=A0;\nvoid setup() { s.attach(9); }\nvoid loop() {\n  int v=analogRead(pot);\n  int a=__CORRUPTED__;\n  s.write(a);\n  delay(15);\n}",comps:["Arduino Uno","Servo Motor","10k\u03a9 Potentiometer","Breadboard"],icon:"\uD83C\uDF9B\uFE0F"},
  {id:59,title:"LED Chase Effect",diff:"beginner",desc:"Chasing LED effect like theater marquee.",code:"int leds[]={2,3,4,5};\nvoid setup() {\n  for(int i=0;i<4;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int s=0;s<4;s++){\n    for(int i=0;i<4;i++) __CORRUPTED__%4)?HIGH:LOW);\n    delay(150);\n  }\n}",comps:["Arduino Uno","4x LEDs","4x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDFC3"},
  {id:60,title:"Battery Monitor",diff:"beginner",desc:"Monitor battery voltage using Arduino.",code:"int batt=A0;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int v=analogRead(batt);\n  float vol=v*(5.0/1023)*2;\n  Serial.print(\"Voltage: \"); Serial.println(vol);\n  delay(1000);\n}",comps:["Arduino Uno","2x 10k\u03a9 Resistors (divider)","Breadboard"],icon:"\uD83D\uDD0B"},
  {id:61,title:"Tone Melody",diff:"beginner",desc:"Play a melody using the tone() function.",code:"int buzzer=8;\nvoid setup() {}\nvoid loop() {\n  __CORRUPTED__; delay(300);\n  __CORRUPTED__; delay(300);\n  __CORRUPTED__; delay(300);\n  __CORRUPTED__; delay(300);\n  __CORRUPTED__; delay(600);\n  noTone(buzzer); delay(2000);\n}",comps:["Arduino Uno","Piezo Buzzer"],icon:"\uD83C\uDFB5"},
  {id:62,title:"Multiple Servos",diff:"beginner",desc:"Control multiple servo motors simultaneously.",code:"#include <Servo.h>\nServo s1,s2;\nvoid setup() { s1.attach(9); s2.attach(10); }\nvoid loop() {\n  s1.write(0); s2.write(180); delay(1000);\n  s1.write(180); s2.write(0); delay(1000);\n}",comps:["Arduino Uno","2x Servo Motors","Jumper Wires"],icon:"\uD83E\uDDBE"},
  {id:63,title:"Digital Thermometer",diff:"beginner",desc:"Temperature displayed on LCD using LM35.",code:"#include <LiquidCrystal_I2C.h>\nLiquidCrystal_I2C lcd(0x27,16,2);\nint lm35=A0;\nvoid setup() {\n  lcd.init(); lcd.backlight();\n}\nvoid loop() {\n  int v=analogRead(lm35);\n  float t=(v*5.0/1023)*100;\n  lcd.setCursor(0,0);\n  lcd.print(\"Temp: \"); lcd.print(t); lcd.print(\" C\");\n  delay(1000);\n}",comps:["Arduino Uno","LM35","16x2 LCD I2C","Breadboard"],icon:"\uD83C\uDF21\uFE0F"},
  {id:64,title:"Obstacle Detector",diff:"beginner",desc:"Detect obstacles using IR sensor.",code:"int ir=2, led=13;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int v=digitalRead(ir);\n  if(v==LOW){ __CORRUPTED__; Serial.println(\"Obstacle!\"); }\n  else __CORRUPTED__;\n  delay(100);\n}",comps:["Arduino Uno","IR Obstacle Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDEA7"},
  {id:65,title:"Color Detector",diff:"beginner",desc:"Detect colors using TCS3200 sensor.",code:"int s0=2,s1=3,s2=4,s3=5,out=6;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  for(int c=0;c<3;c++){\n    __CORRUPTED__; __CORRUPTED__&1);\n    delay(100);\n    __CORRUPTED__); Serial.print(\" \");\n  }\n  Serial.println();\n  delay(500);\n}",comps:["Arduino Uno","TCS3200 Color Sensor","Jumper Wires"],icon:"\uD83C\uDFA8"},
  {id:66,title:"Shock Sensor",diff:"beginner",desc:"Detect vibration/shock using a vibration sensor.",code:"int shock=2, led=13;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  if(digitalRead(shock)==HIGH){ __CORRUPTED__; delay(200); }\n  else __CORRUPTED__;\n}",comps:["Arduino Uno","Vibration/Shock Sensor","LED","220\u03a9 Resistor"],icon:"\uD83D\uDCA5"},
  {id:67,title:"Weight Sensor",diff:"beginner",desc:"Read load cell / weight sensor with HX711.",code:"#include <HX711.h>\nHX711 scale;\n#define DT A1\n#define SCK A0\nvoid setup() {\n  Serial.begin(9600);\n  scale.begin(DT,SCK);\n  scale.tare();\n}\nvoid loop() {\n  float w=scale.get_units(10);\n  Serial.print(\"Weight: \"); Serial.print(w); Serial.println(\" g\");\n  delay(500);\n}",comps:["Arduino Uno","HX711 Amplifier","Load Cell","Breadboard"],icon:"\u2696\uFE0F"},
  {id:68,title:"Button Selector",diff:"beginner",desc:"Select different modes using a single button.",code:"int btn=2, led=13, mode=0, last=0;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int cur=digitalRead(btn);\n  if(last==0 && cur==1){ mode=(mode+1)%3; Serial.print(\"Mode: \"); Serial.println(mode); }\n  __CORRUPTED__;\n  last=cur;\n  delay(100);\n}",comps:["Arduino Uno","Push Button","10k\u03a9 Resistor","LED"],icon:"\uD83C\uDFAF"},
  {id:69,title:"LED Dimmer",diff:"beginner",desc:"Dimmer switch with potentiometer.",code:"int pot=A0, led=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  int v=analogRead(pot);\n  int b=__CORRUPTED__;\n  __CORRUPTED__;\n}",comps:["Arduino Uno","LED","220\u03a9 Resistor","10k\u03a9 Pot","Breadboard"],icon:"\uD83C\uDF9A\uFE0F"},
  {id:70,title:"Tone Keyboard",diff:"beginner",desc:"Simple tone keyboard with 4 buttons.",code:"int notes[]={262,330,392,523};\nint btns[]={2,3,4,5};\nint buzzer=8;\nvoid setup() {\n  for(int i=0;i<4;i++) __CORRUPTED__;\n  __CORRUPTED__;\n}\nvoid loop() {\n  for(int i=0;i<4;i++){\n    if(digitalRead(btns[i])==HIGH){ __CORRUPTED__; delay(150); noTone(buzzer); }\n  }\n}",comps:["Arduino Uno","Piezo Buzzer","4x Push Buttons","4x 10k\u03a9 Resistors"],icon:"\uD83C\uDFB9"},
  {id:71,title:"Light Theremin",diff:"beginner",desc:"Control pitch with light using LDR.",code:"int ldr=A0, buzzer=8;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  int v=analogRead(ldr);\n  int f=__CORRUPTED__;\n  __CORRUPTED__;\n  delay(50);\n}",comps:["Arduino Uno","LDR","10k\u03a9 Resistor","Piezo Buzzer"],icon:"\uD83D\uDC7B"},
  {id:72,title:"Festive LED Pattern",diff:"beginner",desc:"Festive blinking LED pattern (Christmas).",code:"int leds[]={2,3,4,5,6,7,8,9};\nvoid setup() {\n  for(int i=0;i<8;i++) __CORRUPTED__;\n}\nvoid loop() {\n  for(int i=0;i<8;i+=2){ __CORRUPTED__; __CORRUPTED__; }\n  delay(500);\n  for(int i=0;i<8;i+=2){ __CORRUPTED__; __CORRUPTED__; }\n  delay(500);\n}",comps:["Arduino Uno","8x LEDs","8x 220\u03a9 Resistors","Breadboard"],icon:"\uD83C\uDF84"},
  // --- PRO (36 projects) ---
  {id:73,title:"Smart Home System",diff:"pro",desc:"Full smart home automation with sensors and relays.",code:"// Smart Home System\nint pir=2, gas=A0, relay=8, buzzer=9;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(digitalRead(pir)){ Serial.println(\"Motion\"); __CORRUPTED__; }\n  if(analogRead(gas)>500){ __CORRUPTED__; }\n  else { __CORRUPTED__; }\n  delay(200);\n}",comps:["Arduino Uno","PIR Sensor","MQ-2 Gas Sensor","Relay Module","Buzzer","ESP8266"],icon:"\uD83C\uDFE0"},
  {id:74,title:"Weather Station",diff:"pro",desc:"Complete weather station with DHT22, BMP180.",code:"#include <DHT.h>\n#include <Adafruit_BMP085.h>\n#define DHTPIN 2\nDHT dht(DHTPIN,DHT22);\nAdafruit_BMP085 bmp;\nvoid setup() {\n  Serial.begin(9600);\n  dht.begin(); bmp.begin();\n}\nvoid loop() {\n  float h=dht.readHumidity();\n  float t=dht.readTemperature();\n  float p=bmp.readPressure()/100.0;\n  Serial.print(\"Temp: \"); Serial.print(t);\n  Serial.print(\"C Hum: \"); Serial.print(h);\n  Serial.print(\"% Pres: \"); Serial.print(p); Serial.println(\" hPa\");\n  delay(2000);\n}",comps:["Arduino Uno","DHT22","BMP180 Barometric","Rain Gauge","Anemometer","SD Card"],icon:"\uD83C\uDF24\uFE0F"},
  {id:75,title:"IoT Plant Watering",diff:"pro",desc:"Automated plant watering system with IoT monitoring.",code:"int soil=A0, pump=8;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n}\nvoid loop() {\n  int m=analogRead(soil);\n  Serial.print(\"Moisture: \"); Serial.println(m);\n  if(m>700){ __CORRUPTED__; delay(2000); __CORRUPTED__; }\n  delay(10000);\n}",comps:["Arduino Uno","Soil Moisture Sensor","Water Pump","Relay Module","ESP8266","HC-05"],icon:"\uD83C\uDF31"},
  {id:76,title:"GPS Tracker",diff:"pro",desc:"Real-time GPS tracking with data logging.",code:"#include <TinyGPS++.h>\n#include <SoftwareSerial.h>\nTinyGPSPlus gps;\nSoftwareSerial ss(3,2);\nvoid setup() {\n  Serial.begin(9600);\n  ss.begin(9600);\n}\nvoid loop() {\n  while(ss.available()>0){\n    if(gps.encode(ss.read())){\n      if(gps.location.isValid()){\n        Serial.print(\"Lat: \"); Serial.print(gps.location.lat(),6);\n        Serial.print(\" Lng: \"); Serial.println(gps.location.lng(),6);\n      }\n    }\n  }\n}",comps:["Arduino Uno","NEO-6M GPS Module","SD Card Module","OLED Display"],icon:"\uD83D\uDCCD"},
  {id:77,title:"Bluetooth Robot Car",diff:"pro",desc:"Smartphone-controlled robot car via Bluetooth.",code:"#include <AFMotor.h>\nAF_DCMotor m1(1), m2(2);\nchar cmd;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  if(Serial.available()){\n    cmd=Serial.read();\n    switch(cmd){\n      case 'F': m1.run(FORWARD); m2.run(FORWARD); break;\n      case 'B': m1.run(BACKWARD); m2.run(BACKWARD); break;\n      case 'L': m1.run(BACKWARD); m2.run(FORWARD); break;\n      case 'R': m1.run(FORWARD); m2.run(BACKWARD); break;\n      case 'S': m1.run(RELEASE); m2.run(RELEASE); break;\n    }\n  }\n}",comps:["Arduino Uno","L298N Motor Driver","2x DC Motors","HC-05 Bluetooth","Battery","Chassis"],icon:"\uD83E\uDD16"},
  {id:78,title:"RFID Door Lock",diff:"pro",desc:"Secure door lock with RFID authentication.",code:"#include <MFRC522.h>\n#include <SPI.h>\n#define SS 10\n#define RST 9\nMFRC522 rfid(SS,RST);\nint relay=8;\nbyte valid[]={0x12,0x34,0x56,0x78};\nvoid setup() {\n  __CORRUPTED__;\n  SPI.begin(); rfid.PCD_Init();\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(rfid.PICC_IsNewCardPresent() && rfid.PICC_ReadCardSerial()){\n    bool match=true;\n    for(int i=0;i<4;i++){\n      if(rfid.uid.uidByte[i]!=valid[i]){ match=false; break; }\n    }\n    if(match){ __CORRUPTED__; delay(2000); __CORRUPTED__; }\n    rfid.PICC_HaltA();\n  }\n}",comps:["Arduino Uno","MFRC522 RFID","Solenoid Lock","Relay","LCD 16x2","Keypad"],icon:"\uD83D\uDD12"},
  {id:79,title:"Drone Flight Controller",diff:"pro",desc:"Basic quadcopter flight controller with MPU6050.",code:"#include <Wire.h>\n#include <MPU6050.h>\nMPU6050 mpu;\nint m1=9,m2=10,m3=11,m4=12;\nvoid setup() {\n  Wire.begin(); mpu.initialize();\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  int ax,ay,az,gx,gy,gz;\n  mpu.getMotion6(&ax,&ay,&az,&gx,&gy,&gz);\n  int throttle=__CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n  delay(10);\n}",comps:["Arduino Nano","MPU6050 Gyro","4x Brushless Motors","4x ESCs","LiPo Battery","Frame"],icon:"\uD83D\uDE81"},
  {id:80,title:"Voice Controlled Home",diff:"pro",desc:"Control home appliances with voice commands.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nint relay[]={8,9,10};\nvoid setup() {\n  for(int i=0;i<3;i++) __CORRUPTED__;\n  bt.begin(9600);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(bt.available()){\n    char c=bt.read();\n    if(c=='1') __CORRUPTED__;\n    if(c=='0') __CORRUPTED__;\n    if(c=='3') __CORRUPTED__;\n    if(c=='2') __CORRUPTED__;\n  }\n}",comps:["Arduino Uno","HC-05 Bluetooth","3x Relay Modules","BT Voice Control App"],icon:"\uD83C\uDF99\uFE0F"},
  {id:81,title:"DIY Oscilloscope",diff:"pro",desc:"Build a simple oscilloscope using Arduino and Processing.",code:"int analogPin=A0;\nvoid setup() { Serial.begin(115200); }\nvoid loop() {\n  int val=analogRead(analogPin);\n  Serial.println(val);\n  delayMicroseconds(100);\n}",comps:["Arduino Uno","OLED Display","Rotary Encoder","Jumper Wires","Processing IDE"],icon:"\uD83D\uDCCA"},
  {id:82,title:"Fingerprint Lock",diff:"pro",desc:"Biometric fingerprint door lock system.",code:"#include <Adafruit_Fingerprint.h>\n#include <SoftwareSerial.h>\nSoftwareSerial mySerial(2,3);\nAdafruit_Fingerprint finger(&mySerial);\nint relay=8;\nvoid setup() {\n  __CORRUPTED__;\n  Serial.begin(9600);\n  finger.begin(57600);\n}\nvoid loop() {\n  int id=finger.getImage();\n  if(id==FINGERPRINT_OK){\n    id=finger.fingerFastSearch();\n    if(id!=FINGERPRINT_NOTFOUND){\n      __CORRUPTED__; delay(3000); __CORRUPTED__;\n    }\n  }\n}",comps:["Arduino Uno","Fingerprint Sensor (R305)","Solenoid Lock","Relay","LCD","Keypad"],icon:"\uD83D\uDD90\uFE0F"},
  {id:83,title:"Line Follower Bot",diff:"pro",desc:"Autonomous line-following robot with PID control.",code:"int s1=A0,s2=A1,s3=A2,s4=A3,s5=A4;\nint enA=5,in1=6,in2=7,in3=8,in4=9,enB=10;\nvoid setup() {\n  for(int i=5;i<=10;i++) __CORRUPTED__;\n}\nvoid loop() {\n  int v1=analogRead(s1)>500?1:0;\n  int v3=analogRead(s3)>500?1:0;\n  int v5=analogRead(s5)>500?1:0;\n  if(v3==1){ forward(); }\n  else if(v1==1){ left(); }\n  else if(v5==1){ right(); }\n  else { stop(); }\n}\nvoid forward(){ __CORRUPTED__;__CORRUPTED__;__CORRUPTED__;__CORRUPTED__; __CORRUPTED__;__CORRUPTED__; }\nvoid left(){ __CORRUPTED__;__CORRUPTED__;__CORRUPTED__;__CORRUPTED__; __CORRUPTED__;__CORRUPTED__; }\nvoid right(){ __CORRUPTED__;__CORRUPTED__;__CORRUPTED__;__CORRUPTED__; __CORRUPTED__;__CORRUPTED__; }\nvoid stop(){ __CORRUPTED__;__CORRUPTED__;__CORRUPTED__;__CORRUPTED__; }",comps:["Arduino Uno","5x IR Sensors","L298N Motor Driver","2x DC Motors","Robot Chassis","Battery"],icon:"\u2796"},
  {id:84,title:"Solar Charger Monitor",diff:"pro",desc:"Monitor solar panel voltage, current, and charge.",code:"int vPin=A0, iPin=A1;\nvoid setup() { Serial.begin(9600); }\nvoid loop() {\n  int v=analogRead(vPin);\n  int i=analogRead(iPin);\n  float vol=v*(5.0/1023)*5;\n  float cur=i*(5.0/1023)/0.185;\n  float power=vol*cur;\n  Serial.print(\"V: \"); Serial.print(vol);\n  Serial.print(\" I: \"); Serial.print(cur);\n  Serial.print(\" P: \"); Serial.println(power);\n  delay(1000);\n}",comps:["Arduino Uno","ACS712 Current Sensor","Voltage Divider","LCD 16x2","Solar Panel","Battery"],icon:"\u2600\uFE0F"},
  {id:85,title:"BLE Beacon Scanner",diff:"pro",desc:"Scan for Bluetooth Low Energy devices using ESP32.",code:"#include <BLEDevice.h>\nvoid setup() {\n  Serial.begin(115200);\n  BLEDevice::init(\"Scanner\");\n}\nvoid loop() {\n  BLEScan* s=BLEDevice::getScan();\n  s->setActiveScan(true);\n  BLEScanResults r=s->start(5);\n  for(int i=0;i<r.getCount();i++){\n    BLEAdvertisedDevice d=r.getDevice(i);\n    Serial.print(d.getAddress().toString().c_str());\n    Serial.print(\" RSSI: \"); Serial.println(d.getRSSI());\n  }\n  delay(10000);\n}",comps:["ESP32","BLE Compatible Device","USB Cable"],icon:"\uD83D\uDCF6"},
  {id:86,title:"Radar System",diff:"pro",desc:"Build a radar using ultrasonic sensor and servo.",code:"#include <Servo.h>\nServo s;\nint trig=9, echo=10;\nvoid setup() {\n  Serial.begin(9600);\n  s.attach(8);\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  for(int a=0;a<=180;a+=2){\n    s.write(a); delay(30);\n    __CORRUPTED__; delayMicroseconds(2);\n    __CORRUPTED__; delayMicroseconds(10); __CORRUPTED__;\n    long dur=__CORRUPTED__;\n    float dist=dur*0.034/2;\n    Serial.print(a); __CORRUPTED__; Serial.println(dist);\n  }\n}",comps:["Arduino Uno","HC-SR04 Ultrasonic","Servo Motor","Processing IDE","Breadboard"],icon:"\uD83D\uDCE1"},
  {id:87,title:"MIDI Controller",diff:"pro",desc:"Build a MIDI controller with buttons and pots.",code:"int pots[]={A0,A1,A2,A3};\nint btns[]={2,3,4,5};\nint cc[]={1,2,3,4};\nvoid setup() {\n  for(int i=0;i<4;i++) __CORRUPTED__;\n  Serial.begin(31250);\n}\nvoid loop() {\n  for(int i=0;i<4;i++){\n    int v=analogRead(pots[i])>>3;\n    Serial.write(0xB0); Serial.write(cc[i]); Serial.write(v);\n    if(!digitalRead(btns[i])){\n      Serial.write(0x90); Serial.write(60+i); Serial.write(127);\n      delay(100);\n      Serial.write(0x80); Serial.write(60+i); Serial.write(0);\n    }\n  }\n  delay(10);\n}",comps:["Arduino Uno","4x Potentiometers","4x Push Buttons","MIDI Jack","Breadboard"],icon:"\uD83C\uDFB9"},
  {id:88,title:"CAN Bus Reader",diff:"pro",desc:"Read and display CAN bus data from a vehicle.",code:"#include <MCP_CAN.h>\nMCP_CAN CAN(10);\nvoid setup() {\n  Serial.begin(115200);\n  while(CAN.begin(MCP_ANY, CAN_500KBPS, MCP_8MHZ)!=CAN_OK){}\n  CAN.setMode(MCP_NORMAL);\n}\nvoid loop() {\n  unsigned long id; byte len; byte buf[8];\n  if(CAN.readMsgBuf(&id, &len, buf)==CAN_OK){\n    Serial.print(\"ID: \"); __CORRUPTED__;\n    Serial.print(\" Data: \");\n    for(int i=0;i<len;i++){ __CORRUPTED__; Serial.print(\" \"); }\n    Serial.println();\n  }\n}",comps:["Arduino Uno","MCP2515 CAN Module","CAN Transceiver","OBD-II Cable"],icon:"\uD83D\uDE97"},
  {id:89,title:"Function Generator",diff:"pro",desc:"Generate sine, square, and triangle waves.",code:"int out=9;\nvoid setup() { __CORRUPTED__; }\nvoid loop() {\n  for(int i=0;i<256;i++){\n    int v=127+127*sin(i*2*PI/256);\n    __CORRUPTED__;\n    delayMicroseconds(50);\n  }\n}",comps:["Arduino Uno","Potentiometer","Crystal Oscillator","Op-Amp Circuit","Breadboard"],icon:"\u3030\uFE0F"},
  {id:90,title:"LIDAR Lite Sensor",diff:"pro",desc:"Distance measurement using LIDAR-Lite v3.",code:"#include <Wire.h>\n#include <LIDARLite.h>\nLIDARLite lidar;\nvoid setup() {\n  Serial.begin(9600);\n  lidar.begin(0,true);\n  lidar.configure(0);\n}\nvoid loop() {\n  int dist=lidar.distance();\n  Serial.print(\"Distance: \"); Serial.print(dist); Serial.println(\" cm\");\n  delay(100);\n}",comps:["Arduino Uno","LIDAR-Lite v3","I2C Connection","Mounting"],icon:"\uD83D\uDDA6"},
  {id:91,title:"GSM SMS Alert",diff:"pro",desc:"Send SMS alerts using GSM module.",code:"#include <SoftwareSerial.h>\nSoftwareSerial gsm(7,8);\nvoid setup() {\n  gsm.begin(9600);\n  Serial.begin(9600);\n  delay(1000);\n  gsm.println(\"AT+CMGF=1\");\n  delay(500);\n  gsm.println(\"AT+CMGS=\\\\\"+1234567890\\\\\"\");\n  delay(500);\n  gsm.print(\"Alert from Arduino!\");\n  gsm.write(26);\n}\nvoid loop() {}",comps:["Arduino Uno","SIM800L GSM Module","SIM Card","Antenna","Power Supply"],icon:"\uD83D\uDCF1"},
  {id:92,title:"RTC Clock",diff:"pro",desc:"Real-time clock with alarm and temperature display.",code:"#include <RTClib.h>\n#include <LiquidCrystal_I2C.h>\nRTC_DS3231 rtc;\nLiquidCrystal_I2C lcd(0x27,16,2);\nvoid setup() {\n  lcd.init(); lcd.backlight();\n  rtc.begin();\n  if(rtc.lostPower()) rtc.adjust(DateTime(F(__DATE__),F(__TIME__)));\n}\nvoid loop() {\n  DateTime n=rtc.now();\n  lcd.setCursor(0,0);\n  lcd.print(n.hour()); lcd.print(\":\");\n  lcd.print(n.minute()); lcd.print(\":\"); lcd.print(n.second());\n  lcd.setCursor(0,1);\n  lcd.print(n.day()); lcd.print(\"/\"); lcd.print(n.month()); lcd.print(\"/\"); lcd.print(n.year());\n  delay(1000);\n}",comps:["Arduino Uno","DS3231 RTC","16x2 LCD I2C","Buzzer","Breadboard"],icon:"\uD83D\uDD52"},
  {id:93,title:"ECG Monitor",diff:"pro",desc:"Measure heart electrical activity using AD8232.",code:"int ecg=A0, led=13;\nvoid setup() {\n  Serial.begin(115200);\n  __CORRUPTED__;\n}\nvoid loop() {\n  int v=analogRead(ecg);\n  Serial.println(v);\n  if(v>600) __CORRUPTED__;\n  else __CORRUPTED__;\n  delay(10);\n}",comps:["Arduino Uno","AD8232 ECG Module","ECG Electrodes","OLED Display","Jumper Wires"],icon:"\uD83D\uDC93"},
  {id:94,title:"Spectrum Analyzer",diff:"pro",desc:"Audio spectrum analyzer with MSGEQ7.",code:"int strobe=2, reset=3, dcOut=A0;\nint freqs[7];\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  Serial.begin(9600);\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__; delay(1); __CORRUPTED__;\n  for(int i=0;i<7;i++){\n    __CORRUPTED__; delay(1);\n    freqs[i]=analogRead(dcOut);\n    __CORRUPTED__; delay(1);\n  }\n  for(int i=0;i<7;i++){ Serial.print(freqs[i]); Serial.print(\" \"); }\n  Serial.println();\n  delay(50);\n}",comps:["Arduino Uno","MSGEQ7 Spectrum","Audio Jack","LED Matrix","Breadboard"],icon:"\uD83D\uDCCA"},
  {id:95,title:"RF Remote Switch",diff:"pro",desc:"Wireless remote control using 433MHz RF modules.",code:"#include <RCSwitch.h>\nRCSwitch rf = RCSwitch();\nint relay=8;\nvoid setup() {\n  __CORRUPTED__;\n  rf.enableReceive(2);\n}\nvoid loop() {\n  if(rf.available()){\n    int v=rf.getReceivedValue();\n    if(v==12345) __CORRUPTED__;\n    if(v==12346) __CORRUPTED__;\n    rf.resetAvailable();\n  }\n}",comps:["Arduino Uno","433MHz RF Receiver","433MHz RF Transmitter","Relay Module","Remote"],icon:"\uD83D\uDCFB"},
  {id:96,title:"Digital Scale",diff:"pro",desc:"Precision digital scale with HX711 and load cell.",code:"#include <HX711.h>\nHX711 scale;\nint dt=A1, sck=A0;\nvoid setup() {\n  Serial.begin(9600);\n  scale.begin(dt,sck);\n  scale.set_scale(2280.f);\n  scale.tare();\n}\nvoid loop() {\n  float w=scale.get_units(5);\n  if(w<0) w=0;\n  Serial.print(\"Weight: \"); Serial.print(w); Serial.println(\" g\");\n  delay(500);\n}",comps:["Arduino Uno","HX711 Amplifier","5kg Load Cell","LCD 16x2 I2C","Breadboard"],icon:"\u2696\uFE0F"},
  {id:97,title:"Ultrasonic Glasses",diff:"pro",desc:"Wearable obstacle detection for the visually impaired.",code:"int trig=9,echo=10,vib=8,buzzer=7;\nvoid setup() {\n  __CORRUPTED__; __CORRUPTED__;\n  __CORRUPTED__; __CORRUPTED__;\n}\nvoid loop() {\n  __CORRUPTED__; delayMicroseconds(2);\n  __CORRUPTED__; delayMicroseconds(10); __CORRUPTED__;\n  long dur=__CORRUPTED__;\n  float dist=dur*0.034/2;\n  if(dist<50){ __CORRUPTED__; __CORRUPTED__; }\n  else { __CORRUPTED__; noTone(buzzer); }\n  delay(100);\n}",comps:["Arduino Nano","HC-SR04","Vibration Motor","Piezo Buzzer","Glasses Frame","Battery"],icon:"\uD83D\uDCD3"},
  {id:98,title:"GPS Speedometer",diff:"pro",desc:"GPS-based speedometer for bicycles/vehicles.",code:"#include <TinyGPS++.h>\n#include <SoftwareSerial.h>\nTinyGPSPlus gps;\nSoftwareSerial ss(3,2);\nvoid setup() {\n  Serial.begin(9600);\n  ss.begin(9600);\n}\nvoid loop() {\n  while(ss.available()) gps.encode(ss.read());\n  if(gps.location.isValid()){\n    float speed=gps.speed.kmph();\n    Serial.print(\"Speed: \"); Serial.print(speed); Serial.println(\" km/h\");\n  }\n  delay(1000);\n}",comps:["Arduino Uno","NEO-6M GPS","OLED Display","Push Button","Battery"],icon:"\uD83C\uDFCE\uFE0F"},
  {id:99,title:"ESP32 Security Cam",diff:"pro",desc:"ESP32-CAM based security camera with motion detection.",code:"#include \"esp_camera.h\"\n#define PWDN_GPIO_NUM 32\n#define RESET_GPIO_NUM -1\n#define XCLK_GPIO_NUM 0\n#define SIOD_GPIO_NUM 26\n#define SIOC_GPIO_NUM 27\nvoid setup() {\n  Serial.begin(115200);\n  camera_config_t c;\n  c.pin_pwdn=PWDN_GPIO_NUM; c.pin_reset=RESET_GPIO_NUM;\n  c.pin_xclk=XCLK_GPIO_NUM; c.pin_sscb_sda=SIOD_GPIO_NUM;\n  c.pin_sscb_scl=SIOC_GPIO_NUM;\n  esp_err_t e=esp_camera_init(&c);\n  if(e!=ESP_OK){ Serial.println(\"Camera fail\"); return; }\n  Serial.println(\"Camera ready\");\n}\nvoid loop() {}",comps:["ESP32-CAM","OV2640 Camera","FTDI Programmer","5V Power Supply"],icon:"\uD83D\uDCF7"},
  {id:100,title:"Smart Mirror",diff:"pro",desc:"Interactive smart mirror with time, weather, IoT.",code:"// Smart Mirror using ESP32\n#include <WiFi.h>\n#include <HTTPClient.h>\nconst char* ssid=\"yourSSID\";\nconst char* pass=\"yourPASS\";\nvoid setup() {\n  Serial.begin(115200);\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED){ delay(500); }\n  Serial.println(\"Connected\");\n}\nvoid loop() {\n  HTTPClient http;\n  http.begin(\"http://api.weatherapi.com/v1/current.json?key=YOUR_KEY&q=London\");\n  int code=http.GET();\n  if(code>0){ Serial.println(http.getString()); }\n  http.end();\n  delay(60000);\n}",comps:["ESP32","Two-way Mirror","LCD Monitor","RTC Module","DHT22","Frame"],icon:"\uD83E\uDDDE"},
  {id:101,title:"BLE Soil Sensor",diff:"pro",desc:"Wireless soil monitoring with BLE.",code:"#include <BLEDevice.h>\nBLECharacteristic *c;\nbool connected=false;\nint soil=A0;\nvoid setup() {\n  __CORRUPTED__;\n  BLEDevice::init(\"SoilSensor\");\n  BLEServer *s=BLEDevice::createServer();\n  BLEService *sv=s->createService(\"1234\");\n  c=sv->createCharacteristic(\"5678\",BLECharacteristic::PROPERTY_READ|BLECharacteristic::PROPERTY_NOTIFY);\n  sv->start();\n  BLEAdvertising *a=BLEDevice::getAdvertising();\n  a->addServiceUUID(\"1234\"); a->start();\n}\nvoid loop() {\n  int v=analogRead(soil);\n  char buf[8]; itoa(v,buf,10);\n  c->setValue(buf); c->notify();\n  delay(5000);\n}",comps:["ESP32","Soil Moisture Sensor","Battery","3D Printed Case"],icon:"\uD83C\uDF3F"},
  {id:102,title:"PID Temperature Control",diff:"pro",desc:"Precision temperature control with PID algorithm.",code:"int heater=9, sensor=A0;\ndouble setpoint=100, kp=2, ki=5, kd=1;\ndouble input, output, error, lastErr, cumErr;\nunsigned long lastT;\nvoid setup() { __CORRUPTED__; lastT=millis(); }\nvoid loop() {\n  unsigned long now=millis();\n  double dt=(now-lastT)/1000.0;\n  input=analogRead(sensor)*5.0/1023*100;\n  error=setpoint-input;\n  cumErr+=error*dt;\n  double dErr=(error-lastErr)/dt;\n  output=kp*error+ki*cumErr+kd*dErr;\n  output=__CORRUPTED__;\n  __CORRUPTED__;\n  lastErr=error; lastT=now;\n  delay(100);\n}",comps:["Arduino Uno","Thermocouple","Solid State Relay","Heater","K-Type ADC"],icon:"\uD83C\uDF21\uFE0F"},
  {id:103,title:"Web Server LED",diff:"pro",desc:"Control LED from a web browser using ESP8266.",code:"#include <ESP8266WiFi.h>\n#include <ESP8266WebServer.h>\nconst char* ssid=\"........\";\nconst char* pass=\"........\";\nESP8266WebServer server(80);\nint led=2;\nvoid setup() {\n  __CORRUPTED__;\n  WiFi.begin(ssid,pass);\n  while(WiFi.status()!=WL_CONNECTED) delay(500);\n  server.on(\"/\",[](){ server.send(200,\"text/html\",\"<h1>LED</h1><a href='/on'>ON</a><a href='/off'>OFF</a>\"); });\n  server.on(\"/on\",[](){ __CORRUPTED__; server.sendHeader(\"Location\",\"/\"); server.send(303); });\n  server.on(\"/off\",[](){ __CORRUPTED__; server.sendHeader(\"Location\",\"/\"); server.send(303); });\n  server.begin();\n}\nvoid loop() { server.handleClient(); }",comps:["ESP8266 (NodeMCU)","LED","220\u03a9 Resistor","Breadboard"],icon:"\uD83C\uDF10"},
  {id:104,title:"MQTT IoT Dashboard",diff:"pro",desc:"IoT dashboard using MQTT protocol with sensors.",code:"#include <ESP8266WiFi.h>\n#include <PubSubClient.h>\nconst char* mqtt_server=\"broker.hivemq.com\";\nWiFiClient esp; PubSubClient client(esp);\nvoid setup() {\n  WiFi.begin(\"SSID\",\"PASS\");\n  client.setServer(mqtt_server,1883);\n}\nvoid loop() {\n  if(!client.connected()){ client.connect(\"arduinoClient\"); client.subscribe(\"home/led\"); }\n  client.loop();\n}",comps:["ESP8266","DHT22","PIR Sensor","Relay","MQTT Broker","Node-RED"],icon:"\uD83D\uDCCA"},
  {id:105,title:"NeoPixel LED Strip",diff:"pro",desc:"Addressable LED strip with animations.",code:"#include <Adafruit_NeoPixel.h>\n#define PIN 6\n#define NUMPIXELS 30\nAdafruit_NeoPixel px(NUMPIXELS,PIN,NEO_GRB+NEO_KHZ800);\nvoid setup() { px.begin(); px.setBrightness(50); }\nvoid loop() {\n  for(int i=0;i<NUMPIXELS;i++){\n    px.setPixelColor(i,px.Color(255,0,0));\n    px.show(); delay(30);\n    px.setPixelColor(i,px.Color(0,0,0));\n  }\n}",comps:["Arduino Uno","NeoPixel Strip (WS2812B)","5V Power Supply","Capacitor"],icon:"\u2728"},
  {id:106,title:"Pulse Oximeter",diff:"pro",desc:"Measure blood oxygen and heart rate with MAX30100.",code:"#include <MAX30100_PulseOximeter.h>\nPulseOximeter pox;\nuint32_t tsLastReport=0;\nvoid onBeat(){ Serial.println(\"Beat!\"); }\nvoid setup() {\n  Serial.begin(9600);\n  pox.begin(); pox.setOnBeatDetectedCallback(onBeat);\n}\nvoid loop() {\n  pox.update();\n  if(millis()-tsLastReport>2000){\n    Serial.print(\"BPM: \"); Serial.print(pox.getHeartRate());\n    Serial.print(\" SpO2: \"); Serial.println(pox.getSpO2());\n    tsLastReport=millis();\n  }\n}",comps:["Arduino Nano","MAX30100/MAX30102","OLED Display","Jumper Wires"],icon:"\uD83E\uDE78"},
  {id:107,title:"Crypto Price Ticker",diff:"pro",desc:"Display live crypto prices on OLED.",code:"#include <WiFi.h>\n#include <HTTPClient.h>\n#include <Wire.h>\n#include <Adafruit_SSD1306.h>\nAdafruit_SSD1306 display(128,64,&Wire,-1);\nvoid setup() {\n  display.begin(SSD1306_SWITCHCAPVCC,0x3C);\n  WiFi.begin(\"SSID\",\"PASS\");\n  while(WiFi.status()!=WL_CONNECTED) delay(500);\n}\nvoid loop() {\n  HTTPClient http;\n  http.begin(\"https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd\");\n  int code=http.GET();\n  if(code>0){\n    String r=http.getString();\n    int idx=r.indexOf(\"\\\"usd\\\":\")+6;\n    String p=r.substring(idx,r.indexOf(\"}\",idx));\n    display.clearDisplay();\n    display.setTextSize(2);\n    display.setCursor(0,20);\n    display.print(\"$\"); display.print(p);\n    display.display();\n  }\n  http.end();\n  delay(60000);\n}",comps:["ESP32","0.96\\\" OLED SSD1306","WiFi","Jumper Wires"],icon:"\uD83D\uDCB0"},
  {id:108,title:"AI Voice Assistant",diff:"pro",desc:"Arduino voice assistant with speech recognition.",code:"#include <SoftwareSerial.h>\nSoftwareSerial bt(2,3);\nint relays[]={8,9,10};\nvoid setup() {\n  for(int i=0;i<3;i++) __CORRUPTED__;\n  bt.begin(9600);\n  Serial.begin(9600);\n}\nvoid loop() {\n  if(bt.available()){\n    String cmd=bt.readString();\n    cmd.trim();\n    if(cmd==\"LIGHT ON\") __CORRUPTED__;\n    if(cmd==\"LIGHT OFF\") __CORRUPTED__;\n    if(cmd==\"FAN ON\") __CORRUPTED__;\n    if(cmd==\"FAN OFF\") __CORRUPTED__;\n  }\n}",comps:["Arduino Uno","HC-05 Bluetooth","Relay Module","Google Assistant/IFTTT","Smartphone"],icon:"\uD83C\uDFA4"}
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
let currentPage = 'dashboard';
let currentFilter = 'all';

// ======== PARTICLES ========
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const pA = [];
for(let i=0;i<60;i++){
  pA.push({
    x:Math.random()*canvas.width,
    y:Math.random()*canvas.height,
    r:Math.random()*2+1,
    dx:(Math.random()-0.5)*0.4,
    dy:(Math.random()-0.5)*0.4,
    o:Math.random()*0.4+0.1
  });
}
function drawParticles(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  for(let p of pA){
    ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
    ctx.fillStyle=`rgba(0,212,255,${p.o})`; ctx.fill();
    p.x+=p.dx; p.y+=p.dy;
    if(p.x<0||p.x>canvas.width)p.dx*=-1;
    if(p.y<0||p.y>canvas.height)p.dy*=-1;
  }
  requestAnimationFrame(drawParticles);
}
drawParticles();
window.addEventListener('resize',()=>{canvas.width=window.innerWidth;canvas.height=window.innerHeight});

// ======== LOGIN ========
function switchLoginTab(tab){
  document.querySelectorAll('.login-tabs button').forEach(b=>b.classList.remove('active'));
  if(tab==='login'){
    document.querySelector('.login-tabs button:first-child').classList.add('active');
    document.getElementById('loginForm').style.display='block';
    document.getElementById('signupForm').style.display='none';
  } else {
    document.querySelector('.login-tabs button:last-child').classList.add('active');
    document.getElementById('loginForm').style.display='none';
    document.getElementById('signupForm').style.display='block';
  }
}
function handleLogin(){
  const email=document.getElementById('loginEmail').value;
  const pass=document.getElementById('loginPass').value;
  if(email&&pass){
    document.getElementById('loginPage').classList.add('hidden');
    document.getElementById('app').style.display='block';
    const name=email.split('@')[0];
    document.getElementById('userNameDisplay').textContent=name;
    document.querySelector('.avatar').textContent=name.charAt(0).toUpperCase();
    renderProjects();
    renderTrending();
    renderLearn();
  } else {
    document.getElementById('loginError').style.display='block';
  }
}
function handleSignup(){
  const name=document.getElementById('signupName').value||'Abhiraj';
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('app').style.display='block';
  document.getElementById('userNameDisplay').textContent=name;
  document.querySelector('.avatar').textContent=name.charAt(0).toUpperCase();
  renderProjects();
  renderTrending();
  renderLearn();
}
function handleLogout(){
  document.getElementById('app').style.display='none';
  document.getElementById('loginPage').classList.remove('hidden');
  document.getElementById('sidebar').classList.remove('open');
}

// ======== GOOGLE LOGIN ========
// For real deployment, replace CLIENT_ID with your Google OAuth 2.0 Client ID
const GOOGLE_CLIENT_ID = 'YOUR_GOOGLE_CLIENT_ID.apps.googleusercontent.com';

function handleGoogleLogin(){
  // Demo mode: simulate Google login with sample user data
  // Replace with real Google Identity Services OAuth when you have a Client ID
  const googleUser = {
    name: 'Abhiraj (Google)',
    email: 'abhiraj.google@gmail.com',
    picture: ''
  };
  completeGoogleLogin(googleUser);
}

function completeGoogleLogin(user){
  document.getElementById('loginPage').classList.add('hidden');
  document.getElementById('app').style.display='block';
  document.getElementById('userNameDisplay').textContent=user.name;
  document.querySelector('.avatar').textContent=user.name.charAt(0).toUpperCase();
  renderProjects();
  renderTrending();
  renderLearn();
}

// Load Google Identity Services (uncomment and configure when you have a Client ID)
/*
function loadGoogleIdentity(){
  const script = document.createElement('script');
  script.src = 'https://accounts.google.com/gsi/client';
  script.onload = () => {
    google.accounts.id.initialize({
      client_id: GOOGLE_CLIENT_ID,
      callback: (response) => {
        // Decode JWT to get user info
        const payload = JSON.parse(atob(response.credential.split('.')[1]));
        completeGoogleLogin({
          name: payload.name,
          email: payload.email,
          picture: payload.picture
        });
      }
    });
    google.accounts.id.renderButton(
      document.getElementById('googleButton'),
      { theme: 'outline', size: 'large', width: 280 }
    );
    google.accounts.id.prompt();
  };
  document.head.appendChild(script);
}
// Call loadGoogleIdentity() when you have a real Client ID
*/

// ======== NAVIGATION ========
function navigate(page){
  currentPage=page;
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById(`page-${page}`).classList.add('active');
  document.querySelectorAll('.nav-item').forEach(n=>n.classList.remove('active'));
  const navMap={dashboard:0,projects:1,chatbot:2,learn:3,text2image:4,text2video:5,makewebsite:6,makeapp:7};
  const items=document.querySelectorAll('.nav-item');
  if(items[navMap[page]]) items[navMap[page]].classList.add('active');
  const titles={dashboard:'Dashboard',projects:'Arduino Projects',chatbot:'AI Chatbot',learn:'Learn Coding',text2image:'Text to Image',text2video:'Text to Video',makewebsite:'Make a Website',makeapp:'Make an App'};
  document.getElementById('pageTitle').textContent=titles[page]||'Dashboard';
  document.getElementById('sidebar').classList.remove('open');
}

// ======== THEME ========
function toggleTheme(){
  document.body.classList.toggle('light');
  const isLight=document.body.classList.contains('light');
  document.getElementById('themeBtn').textContent=isLight?'�~?�,?':'dYOT';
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
  const grid=document.getElementById('trendingGrid');
  grid.innerHTML=projects.slice(0,6).map(p=>`
    <div class="project-card" onclick="openProject(${p.id})">
      <div class="project-preview">
        <span class="icon-bg">${p.icon||'�s�'}</span>
        <span class="badge ${p.diff==='beginner'?'badge-beginner':'badge-pro'}">${p.diff==='beginner'?'dYOY Beginner':'dY"� Pro'}</span>
      </div>
      <div class="project-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
      </div>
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
    {title:"dYZ" DALL-E 3 (OpenAI)",content:`<p><strong>Best for:</strong> Realistic and creative images from detailed prompts</p>
    <ul>
      <li>Visit <strong>chat.openai.com</strong> with a ChatGPT Plus subscription ($20/month)</li>
      <li>Type "Generate an image of..." followed by your description</li>
      <li>DALL-E 3 excels at following complex, detailed prompts</li>
      <li>Can generate 1024x1024, 1024x1792, or 1792x1024 images</li>
      <li>Supports inpainting (editing specific parts of an image)</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Be very specific about style, lighting, composition, and mood in your prompt.</div>`},
    {title:"dYZ" Midjourney",content:`<p><strong>Best for:</strong> Artistic, stylized, and aesthetic images</p>
    <ul>
      <li>Access via <strong>Discord</strong> (discord.gg/midjourney)</li>
      <li>Use <strong>/imagine prompt:</strong> command in any Midjourney channel</li>
      <li>Plans start at $10/month for ~200 generations</li>
      <li>Known for stunning visual style, concept art, and character design</li>
      <li>Supports parameters like <strong>--ar 16:9</strong> (aspect ratio), <strong>--v 6</strong> (version), <strong>--s 250</strong> (stylize)</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Add keywords like "cinematic lighting, 4K, octane render, trending on ArtStation" for better results.</div>`},
    {title:"dYZ" Stable Diffusion (Free / Open Source)",content:`<p><strong>Best for:</strong> Free, customizable, runs locally on your PC</p>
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
    {title:"dYZ" Leonardo AI",content:`<p><strong>Best for:</strong> Free tier with daily credits, game assets</p>
    <ul>
      <li>Visit <strong>leonardo.ai</strong> and sign up for free</li>
      <li>Get 150 free credits daily (resets every 24 hours)</li>
      <li>Excellent for game assets, character designs, and UI mockups</li>
      <li>Includes AI Canvas (inpainting/outpainting editor)</li>
      <li>Pre-trained models like "Leonardo Diffusion XL" and "Cinematic"</li>
    </ul>
    <div class="tip">dY'� <strong>Pro tip:</strong> Use "Prompt Magic" toggle for significantly better results with simple prompts.</div>`},
    {title:"dYZ" Adobe Firefly",content:`<p><strong>Best for:</strong> Commercial use, integration with Adobe Creative Cloud</p>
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
  keys.forEach((key,i)=>{
    const container=document.getElementById(ids[i]);
    if(!container) return;
    container.innerHTML=guideData[key].map(s=>`
      <div class="guide-section">
        <h3>${s.title}</h3>
        ${s.content}
      </div>
    `).join('');
  });
}
renderGuides();
function sendChat(){
  const input=document.getElementById('chatInput');
  const msg=input.value.trim();
  if(!msg) return;
  input.value='';
  addChatMessage(msg,'user');
  document.getElementById('typingIndicator').style.display='block';
  setTimeout(()=>{
    document.getElementById('typingIndicator').style.display='none';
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
  div.className=`chat-msg ${sender}`;
  div.innerHTML=text.replace(/```(\w*)\n?/g,'<pre><code>').replace(/```/g,'</code></pre>').replace(/\n/g,'<br>');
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


