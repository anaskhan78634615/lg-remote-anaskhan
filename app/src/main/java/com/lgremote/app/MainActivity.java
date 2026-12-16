package com.lgremote.app;
import android.app.Activity;
import android.os.Bundle;
import android.hardware.ConsumerIrManager;
import android.webkit.*;
import java.util.*;
public class MainActivity extends Activity {
 private WebView view; private ConsumerIrManager ir;
 private static final Map<String,Integer> CODES=new HashMap<>();
 static {
 String[] keys={"OFF","ON","HOME","MENU","BACK","UP","DOWN","LEFT","RIGHT","ENTER","CHUP","CHDOWN","VOLUP","VOLDOWN","MUTE","INFO","PLAY","PAUSE"};
 int[] codes={0xC5,0xC4,0x7C,0x43,0x28,0x40,0x41,0x07,0x06,0x44,0x00,0x01,0x02,0x03,0x09,0xAA,0xB0,0xBA};
 for(int i=0;i<keys.length;i++) CODES.put(keys[i],codes[i]);
 for(int i=0;i<10;i++) CODES.put(Integer.toString(i),0x10+i);
 }
 @Override public void onCreate(Bundle b){super.onCreate(b);ir=(ConsumerIrManager)getSystemService(CONSUMER_IR_SERVICE);view=new WebView(this);setContentView(view);view.setFitsSystemWindows(true);view.getSettings().setJavaScriptEnabled(true);view.getSettings().setDomStorageEnabled(true);view.setWebChromeClient(new WebChromeClient());view.getSettings().setAllowFileAccess(false);view.getSettings().setAllowContentAccess(false);view.setWebViewClient(new WebViewClient(){@Override public boolean shouldOverrideUrlLoading(WebView v,WebResourceRequest r){return true;}});view.addJavascriptInterface(new Bridge(),"NativeRemote");view.loadUrl("file:///android_asset/index.html");}
 static int[] pattern(int command){int[] p=new int[67];p[0]=9000;p[1]=4500;int[] bytes={0x04,0xFB,command,command^255};int j=2;for(int x:bytes)for(int bit=0;bit<8;bit++){p[j++]=560;p[j++]=((x>>bit)&1)==1?1690:560;}p[j]=560;return p;}
 public class Bridge {
 @JavascriptInterface public boolean hasIr(){return ir!=null&&ir.hasIrEmitter();}
 @JavascriptInterface public String command(String key){if(!hasIr())return "No built-in IR blaster detected";if(key.equals("HOTSTAR")||key.equals("YOUTUBE"))return "Direct app IR code not verified. Use Home and navigation.";Integer c=CODES.get(key);if(c==null)return "Unsupported button";try{ir.transmit(38000,pattern(c));return "IR sent: "+key+" (TV response not confirmed)";}catch(RuntimeException e){return "IR transmission failed: "+e.getMessage();}}
 }
 @Override protected void onDestroy(){view.removeJavascriptInterface("NativeRemote");view.destroy();super.onDestroy();}
}
