# Spoken lines for the random events. Synthetic voices from Kokoro (Apache 2.0), one per character, shaped with ffmpeg.
# Run: ~/tts/bin/python3 scripts/voices.py [character ...] [new]   (kokoro-onnx, soundfile; kokoro-v1.0.onnx and voices-v1.0.bin in ~/tts)
import json,os,re,subprocess,sys
from kokoro_onnx import Kokoro
import soundfile as sf,numpy as np
P=lambda f:f"asetrate={int(24000*f)},aresample=24000"
C={# voice, speed, language, effect
 "sandwich":("bf_emma",.92,"en-gb",P(.96)),
 "bob":("bm_fable",.86,"en-gb",P(1.07)+",aecho=.9:.5:24:.18"),
 "genie":("am_onyx",.84,"en-us",P(.9)+",aecho=.9:.6:60:.16"),
 "damien":("am_fenrir",1.12,"en-us",P(.94)+",acompressor=threshold=.06:ratio=8:makeup=4,acrusher=bits=9:mix=.18:mode=log,highpass=f=170"),
 "oldman":("bm_lewis",.8,"en-gb",P(1.05),(5.5,.0011)),
 "dwarf":("bm_george",.76,"en-gb",P(.9),(2.3,.006)),
 "wom":("bm_daniel",.86,"en-gb",P(.95)+",aecho=.9:.6:40:.12",(4.2,.0007)),
 "nex":("bf_isabella",.84,"en-gb",P(.86)+",aecho=.9:.7:55|90:.28|.16",(3.1,.0006)),
 "champ":("am_michael",.95,"en-us",P(.88)+",aecho=.9:.6:25:.1")}
FOOD=["baguette","triangle sandwich","square sandwich","roll","meat pie","kebab","chocolate bar"]
L={"sandwich":["You look hungry to me!","Hope that fills you up!","I said THAT one!"]+[f"Have a {f}, dear. Only that one!" for f in FOOD],
 "bob":["Bring me fish, servant!","Acceptable. You may go.","Useless servant!"]+[f"{n} fish. Now." for n in range(1,21)],
 "genie":["Ah, so you found me, master!","Your wish is granted!"],
 "damien":["Drill time, private!","Get moving!","Faster!","Again!","My grandma is quicker!","Outstanding, private!","Sloppy, but it will do.","Drop and give me twenty!"],
 "oldman":["I have something for you","Good luck. You need it."],
 "dwarf":["I 'new it were you, matey!","'Ere, have some of the good stuff!"],
 "wom":["You took your time.","Everyone thinks I am a harmless old man.","Ask the Draynor bank.","Not bad. That was my warm-up.","You... win...","Dead? I learned that trick in a coffin.","Zamorak owes me a favour.","Well fought, adventurer.","Stop the credits.","I robbed a bank for this hat.","Now we party.","Keep the hat. You earned it.","Back to Lumbridge with you.","Too slow!","Wrong prayer!","Sit down, youngster."],
 "nex":["Four generals dead. Thank you for opening my door.","Breathe in.","Now find me.","Yours will do.","Hold still.","Enough games.","Come closer.","Feed me.","Then we go together.","Put this one with the others."],
 "champ":["For Bob!"]}
SAY={"I 'new it were you, matey!":"I noo it were yooou, matey!","'Ere, have some of the good stuff!":"Ear, have some o' the good stuff!","I said THAT one!":"I said, that one!","I have something for you":"I have something for you."}
slug=lambda k,t:k+"_"+re.sub(r"[^a-z0-9]+","-",t.lower()).strip("-")
if __name__=="__main__":
    k=Kokoro(os.path.expanduser("~/tts/kokoro-v1.0.onnx"),os.path.expanduser("~/tts/voices-v1.0.bin"));I=[]
    for c,(v,sp,la,fx,*vib) in C.items():
        for t in L[c]:
            if sys.argv[1:] and (c not in sys.argv[1:] or "new" in sys.argv and os.path.exists(f"voices/{slug(c,t)}.mp3")):I.append(slug(c,t));continue
            a,r=k.create(SAY.get(t,t),voice=v,speed=sp,lang=la);
            for hz,d in vib:x=np.arange(len(a));a=np.interp(x+d*r*np.sin(x/r*6.2832*hz),x,a)# the voice wavers: read a little ahead and behind
            n=slug(c,t);sf.write("/tmp/v.wav",a,r);I.append(n)
            subprocess.run(["ffmpeg","-v","error","-y","-i","/tmp/v.wav","-map_metadata","-1","-af",f"{fx},silenceremove=start_periods=1:start_threshold=-45dB,loudnorm=I=-16:TP=-1.5,aresample=24000","-ac","1","-c:a","libmp3lame","-b:a","56k","-id3v2_version","0",f"voices/{n}.mp3"],check=True)
    json.dump(I,open("game/src/voices.json","w"))
